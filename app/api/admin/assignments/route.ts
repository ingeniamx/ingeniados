import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const assignmentSchema = z.object({
    userId: z.string(),
    productId: z.string(),
})

// GET: List all purchases/assignments (Admin)
export async function GET() {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const purchases = await prisma.purchase.findMany({
        include: {
            user: { select: { fullName: true, email: true } },
            product: { select: { title: true, type: true } },
            admin: { select: { fullName: true } }
        },
        orderBy: { assignedAt: 'desc' },
        take: 50
    })

    return NextResponse.json(purchases)
}

// POST: Assign product (Verify Admin)
export async function POST(request: Request) {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    try {
        const body = await request.json()
        const { userId, productId } = assignmentSchema.parse(body)

        const purchase = await prisma.purchase.create({
            data: {
                userId,
                productId,
                assignedBy: session.userId,
                status: 'ACTIVE',
            },
        })

        return NextResponse.json(purchase)
    } catch (error) {
        // Check for unique constraint violation (P2002)
        if ((error as any).code === 'P2002') {
            return NextResponse.json({ error: 'Already assigned' }, { status: 409 })
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
