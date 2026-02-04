import { prisma } from '@/lib/prisma'
import { createSession, verifyPassword } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
})

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { email, password } = loginSchema.parse(body)

        // 1. Find user
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        })

        if (!user || !user.isActive) {
            return NextResponse.json(
                { error: 'Invalid credentials or inactive account' },
                { status: 401 }
            )
        }

        // 2. Verify password
        const isValid = await verifyPassword(password, user.passwordHash)
        if (!isValid) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        // 3. Create session
        await createSession({ userId: user.id, role: user.role })

        return NextResponse.json({ success: true, user: { id: user.id, name: user.fullName, role: user.role } })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
