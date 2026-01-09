import { requireUser } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
    const session = await requireUser()

    if (session.role === 'ADMIN') {
        redirect('/admin')
    } else {
        redirect('/employee')
    }
}
