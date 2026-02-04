import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const productSchema = z.object({
    title: z.string().min(3),
    slug: z.string().min(3),
    description: z.string(),
    type: z.enum(['COURSE', 'APP']),
    price: z.number().min(0),
    categoryId: z.string(),
    isPublished: z.boolean().optional(),
})

// GET: List Products (Admin View - All)
export async function GET() {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }
    const products = await prisma.product.findMany({
        include: { category: true }
    })
    return NextResponse.json(products)
}

// POST: Create Product
export async function POST(request: Request) {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    try {
        const body = await request.json()
        const data = productSchema.parse(body)

        const product = await prisma.product.create({
            data: {
                ...data,
                price: data.price, // Ensure decimal handling if needed, but Prisma handles number -> Decimal
            },
        })

        return NextResponse.json(product)
    } catch (error) {
        if ((error as any).code === 'P2002') {
            return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
        }
        console.error(error)
        return NextResponse.json({ error: 'Error creating product' }, { status: 500 })
    }
}
