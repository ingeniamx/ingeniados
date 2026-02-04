import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const checkoutSchema = z.object({
    productIds: z.array(z.string()),
})

// POST: Checkout / Purchase
export async function POST(request: Request) {
    const session = await getSession()
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { productIds } = checkoutSchema.parse(body)

        if (productIds.length === 0) {
            return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
        }

        // Filter out already purchased items to avoid errors or double charging? 
        // For now, we rely on the DB unique constraint and ignore duplicates silently or handle them.
        // Let's use a transaction to create multiple purchases.

        const purchases = await prisma.$transaction(
            productIds.map((productId) =>
                prisma.purchase.upsert({
                    where: {
                        userId_productId: {
                            userId: session.userId,
                            productId: productId
                        }
                    },
                    update: {
                        status: 'ACTIVE' // Re-activate if it was revoked, for example
                    },
                    create: {
                        userId: session.userId,
                        productId: productId,
                        assignedBy: 'SYSTEM_CHECKOUT',
                        status: 'ACTIVE'
                    }
                })
            )
        )

        return NextResponse.json({ success: true, count: purchases.length })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
        }
        console.error(error)
        return NextResponse.json({ error: 'Checkout Failed' }, { status: 500 })
    }
}
