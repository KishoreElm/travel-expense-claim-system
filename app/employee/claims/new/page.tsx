import { getCategories } from '@/app/actions/admin'
import ClaimForm from './ClaimForm'

export default async function NewClaimPage() {
    const categories = await getCategories()

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Submit New Expense Claim</h1>
            <ClaimForm categories={categories} />
        </div>
    )
}
