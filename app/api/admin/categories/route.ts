import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const categorySchema = z.object({
    name: z.string().min(2),
    slug: z.string().min(2),
})

// GET: List Categories
export async function GET() {
    // Public or Admin? Let's say Public for catalog, but this path is api/admin... 
    // Let's keep this strict for Admin management. Public catalog will have its own route.
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }
    const categories = await prisma.category.findMany()
    return NextResponse.json(categories)
}

// POST: Create Category
export async function POST(request: Request) {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    try {
        const body = await request.json()
        const { name, slug } = categorySchema.parse(body)

        const category = await prisma.category.create({
            data: { name, slug },
        })

        return NextResponse.json(category)
    } catch (error) {
        if ((error as any).code === 'P2002') {
            return NextResponse.json({ error: 'Category already exists' }, { status: 409 })
        }
        return NextResponse.json({ error: 'Error creating category' }, { status: 500 })
    }
}
