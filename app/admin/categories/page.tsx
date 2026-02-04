'use client'

import { useState, useEffect } from 'react'
import { Loader2, Plus } from 'lucide-react'

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({ name: '', slug: '' })

    useEffect(() => {
        fetchCategories()
    }, [])

    const fetchCategories = async () => {
        const res = await fetch('/api/admin/categories')
        if (res.ok) {
            const data = await res.json()
            setCategories(data)
        }
        setLoading(false)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const res = await fetch('/api/admin/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        if (res.ok) {
            fetchCategories()
            setFormData({ name: '', slug: '' })
        } else {
            alert('Error creating category')
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Categories</h2>
            {/* Create Form */}
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8 max-w-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20} /> New Category</h3>
                <form onSubmit={handleSubmit} className="flex gap-4">
                    <input
                        type="text" placeholder="Name" required
                        className="flex-1 bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                        type="text" placeholder="Slug (e.g. ai-tools)" required
                        className="flex-1 bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    />
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
                        Add
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {loading ? <Loader2 className="animate-spin" /> : categories.map(cat => (
                    <div key={cat.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center hover:border-indigo-500 transition">
                        <p className="font-bold">{cat.name}</p>
                        <p className="text-xs text-slate-500">{cat.slug}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
