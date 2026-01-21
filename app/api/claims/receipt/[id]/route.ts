import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
    request: NextRequest,
    // context: { params: Promise<{ id: string }> }
    { params }: { params: { id: string } }
) {
    const session = await getSession()
    if (!session) {
        return new NextResponse('Unauthorized', { status: 401 })
    }

    const expense = await prisma.expenseLineItem.findUnique({
        where: { id: params.id },
        select: { billPhotoData: true, photoMimeType: true }
    })

    if (!expense || !expense.billPhotoData) {
        return new NextResponse('Not Found', { status: 404 })
    }

    return new NextResponse(new Uint8Array(expense.billPhotoData), {
        headers: {
            'Content-Type': expense.photoMimeType,
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    })
}

// import { prisma } from '@/lib/prisma'
// import { getSession } from '@/lib/session'
// import { NextRequest, NextResponse } from 'next/server'

// export async function GET(
//     request: NextRequest,
//     { params }: { params: Promise<{ id: string }> }
// ) {
//     const { id } = await params

//     const session = await getSession()
//     if (!session) {
//         return new NextResponse('Unauthorized', { status: 401 })
//     }

//     const expense = await prisma.expenseLineItem.findUnique({
//         where: { id },
//         select: { billPhotoData: true, photoMimeType: true }
//     })

//     if (!expense || !expense.billPhotoData) {
//         return new NextResponse('Not Found', { status: 404 })
//     }

//     return new NextResponse(new Uint8Array(expense.billPhotoData), {
//         headers: {
//             'Content-Type': expense.photoMimeType,
//             'Cache-Control': 'public, max-age=31536000, immutable',
//         },
//     })
// }
