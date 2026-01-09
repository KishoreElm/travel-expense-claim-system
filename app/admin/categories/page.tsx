import { deleteCategory, getCategories } from '@/app/actions/admin'
import CategoryForm from './CategoryForm'
import { Category } from '@prisma/client'

export default async function CategoriesPage() {
    const categories: Category[] = await getCategories()

    return (
        <div className="p-10 max-w-5xl mx-auto space-y-10">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Category Management</h1>
                <p className="text-slate-500 mt-2 font-medium">Manage and organize travel expense categories.</p>
            </div>

            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="text-xl font-bold text-slate-900">Add New Category</h3>
                    <p className="text-sm text-slate-500 font-medium mt-1">Define a new expense type for travel claims.</p>
                </div>
                <div className="p-8">
                    <CategoryForm />
                </div>
            </div>

            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Existing Categories</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Total items registered in the system.</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-black text-slate-500 uppercase tracking-widest">{categories.length} Total</span>
                </div>
                <ul className="divide-y divide-slate-100">
                    {categories.map((category) => (
                        <li key={category.id} className="px-8 py-5 flex justify-between items-center hover:bg-slate-50/50 transition-colors group">
                            <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{category.name}</span>
                            <form action={deleteCategory.bind(null, category.id)}>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                                >
                                    Delete
                                </button>
                            </form>
                        </li>
                    ))}
                    {categories.length === 0 && (
                        <li className="p-12 text-slate-400 font-medium text-center">No categories found. Start by adding one above.</li>
                    )}
                </ul>
            </div>
        </div>
    )
}
