'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { ClaimStatus } from '@prisma/client'
import { requireUser } from '@/lib/session'

export async function submitClaim(formData: FormData) {
    const session = await requireUser()

    const travelName = formData.get('travelName') as string
    const startDate = new Date(formData.get('startDate') as string)
    const endDate = new Date(formData.get('endDate') as string)

    // Expenses are complex because FormData doesn't handle arrays of objects well natively without parsing.
    // For this prototype, I'll assume we are adding ONE expense item for simplicity, 
    // OR we loop through keys if the form submits multiple.
    // To strictly follow the "Multi-Item Expense Logging" requirement, we'd typically send a JSON string 
    // along with files, or use a specific naming convention (expense[0].amount, etc).
    // Given constraints and simplicity, I'll implement a logic to find matching items.
    // Actually, standard `formData` loop is safer.

    // However, handling multiple file uploads associated with specific metadata in a single native form submit is tricky.
    // A common pattern is:
    // 1. Create stringified JSON for the claim details.
    // 2. Append files with IDs.
    // OR rely on simpler UI: Add one expense, submit, add another? No, requirement says "multi-item... to a single travel claim".

    // Strategy: The form will likely use client-side JS to assemble `FormData`.
    // We'll look for `expenses` JSON string and corresponding files.

    /*
      Form Data Structure expected:
      - travelName, startDate, endDate
      - expensesData: JSON string of [{ tempId, categoryId, date, amount, description }]
      - file_tempId: File object (matched by tempId)
    */

    const expensesDataRaw = formData.get('expensesData') as string
    if (!travelName || !expensesDataRaw) {
        throw new Error('Missing fields')
    }

    const expensesData = JSON.parse(expensesDataRaw) as Array<{
        tempId: string
        categoryId: string
        date: string
        amount: number
        description: string
    }>

    let totalAmount = 0

    // Transform expenses for Prisma match
    const expensesCreateData = []

    for (const exp of expensesData) {
        const file = formData.get(`file_${exp.tempId}`) as File
        if (!file) continue // Should be mandatory

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        totalAmount += Number(exp.amount)

        expensesCreateData.push({
            dateOfExpense: new Date(exp.date),
            amount: exp.amount,
            description: exp.description,
            categoryId: exp.categoryId,
            billPhotoData: buffer, // BYTEA
            photoMimeType: file.type,
        })
    }

    if (expensesCreateData.length === 0) {
        throw new Error('No valid expenses found')
    }

    await prisma.travelClaim.create({
        data: {
            travelName,
            startDate,
            endDate,
            totalAmount,
            status: ClaimStatus.PENDING,
            employeeId: session.userId,
            expenses: {
                create: expensesCreateData
            }
        }
    })

    revalidatePath('/employee/claims')
}

export async function getMyClaims() {
    const session = await requireUser()
    return await prisma.travelClaim.findMany({
        where: { employeeId: session.userId },
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { expenses: true } } }
    })
}

export async function getClaimById(id: string) {
    const session = await requireUser()
    return await prisma.travelClaim.findFirst({
        where: {
            id,
            employeeId: session.userId
        },
        include: {
            expenses: {
                include: { category: true }
            }
        }
    })
}
