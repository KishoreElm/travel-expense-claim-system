import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// In a real app, use a library like `jose` to sign/verify JWTs.
// For this prototype, we'll store a simple JSON object in a cookie.
// WARNING: This is not secure for production without signing/encryption.
// I will assuming I can use standard JSON.stringify for now as a "simplistic" approach requested, 
// but will mark TODOs.

const SESSION_COOKIE_NAME = 'travel_expense_session'

export interface SessionData {
    userId: string
    name: string
    role: 'ADMIN' | 'EMPLOYEE'
}

export async function createSession(data: SessionData) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    const sessionValue = JSON.stringify(data)

    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE_NAME, sessionValue, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        expires: expiresAt,
        sameSite: 'lax',
        path: '/',
    })
}

export async function getSession(): Promise<SessionData | null> {
    const cookie = (await cookies()).get(SESSION_COOKIE_NAME)
    if (!cookie) return null

    try {
        return JSON.parse(cookie.value) as SessionData
    } catch (e) {
        return null
    }
}

export async function deleteSession() {
    (await cookies()).delete(SESSION_COOKIE_NAME)
}

export async function requireUser() {
    const session = await getSession()
    if (!session) {
        redirect('/login')
    }
    return session
}

export async function requireAdmin() {
    const session = await requireUser()
    if (session.role !== 'ADMIN') {
        redirect('/dashboard') // or unauthorized page
    }
    return session
}
