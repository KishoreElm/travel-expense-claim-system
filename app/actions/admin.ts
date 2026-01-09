'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { Role, Category, User, ClaimStatus } from '@prisma/client'

// Categories
// Categories
export async function createCategory(prevState: any, formData: FormData) {
    const name = formData.get('name') as string
    if (!name) return { error: 'Name is required' }

    try {
        await prisma.category.create({
            data: { name },
        })

        revalidatePath('/admin/categories')
        return { success: true }
    } catch (e) {
        return { error: 'Failed to create category' }
    }
}

export async function deleteCategory(id: string) {
    try {
        await prisma.category.delete({
            where: { id },
        })
    } catch (error) {
        // Handle error (e.g., category in use)
        console.error('Failed to delete category', error)
    }
    revalidatePath('/admin/categories')
}

export async function getCategories(): Promise<Category[]> {
    return await prisma.category.findMany({
        orderBy: { name: 'asc' },
    })
}

// Employees
export async function createEmployee(prevState: any, formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string // In prod: generated or set by user

    if (!name || !email || !password) {
        return { error: 'Missing fields' }
    }

    try {
        // Check existence
        const existing = await prisma.user.findUnique({ where: { email } })
        if (existing) {
            return { error: 'User already exists' }
        }

        await prisma.user.create({
            data: {
                name,
                email,
                passwordHash: password, // TODO: Hash
                role: Role.EMPLOYEE,
            },
        })

        revalidatePath('/admin/employees')
    } catch (e) {
        console.error('Create employee error:', e)
        return { error: 'Failed to create employee' }
    }
}

export async function getEmployees(): Promise<User[]> {
    return await prisma.user.findMany({
        where: { role: Role.EMPLOYEE },
        orderBy: { name: 'asc' },
    })
}

export async function deleteEmployee(id: string) {
    await prisma.user.delete({ where: { id } })
    revalidatePath('/admin/employees')
}

// Claims
export async function getAllClaims() {
    return await prisma.travelClaim.findMany({
        include: {
            employee: {
                select: { name: true, email: true }
            },
            _count: { select: { expenses: true } }
        },
        orderBy: { createdAt: 'desc' }
    })
}

export async function getClaimById(id: string) {
    return await prisma.travelClaim.findUnique({
        where: { id },
        include: {
            employee: true,
            expenses: {
                include: { category: true }
            }
        }
    })
}

export async function updateClaimStatus(id: string, status: ClaimStatus, rejectionReason?: string) {
    await prisma.travelClaim.update({
        where: { id },
        data: {
            status,
            rejectionReason: status === ClaimStatus.REJECTED ? rejectionReason : null
        }
    })
    revalidatePath('/admin/claims')
    revalidatePath(`/admin/claims/${id}`)
}
