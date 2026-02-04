import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { NextResponse } from 'next/server'

// GET: My Content
export async function GET() {
    const session = await getSession()
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch only active purchases and related product details
    const purchases = await prisma.purchase.findMany({
        where: {
            userId: session.userId,
            status: 'ACTIVE',
        },
        include: {
            product: {
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    thumbnailUrl: true,
                    type: true,
                    // Do NOT expose 'assetUrl' here directly if sensitive
                }
            }
        }
    })

    // Transform to cleaner list
    const content = purchases.map(p => ({
        purchaseId: p.id,
        assignedAt: p.assignedAt,
        ...p.product
    }))

    return NextResponse.json(content)
}
