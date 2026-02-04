'use client'

import { useState, useEffect } from 'react'
import { Loader2, Plus, Box } from 'lucide-react'

export default function AdminProductsPage() {
    const [products, setProducts] = useState<any[]>([])
    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
        title: '', slug: '', description: '', type: 'COURSE', price: 0, categoryId: ''
    })

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const [pRes, cRes] = await Promise.all([
            fetch('/api/admin/products'),
            fetch('/api/admin/categories')
        ])
        if (pRes.ok) setProducts(await pRes.json())
        if (cRes.ok) setCategories(await cRes.json())
        setLoading(false)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const res = await fetch('/api/admin/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...formData, price: Number(formData.price) })
        })
        if (res.ok) {
            fetchData()
            alert('Product created')
        } else {
            alert('Error')
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Products</h2>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20} /> New Product</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text" placeholder="Title" required
                        className="bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                    <input
                        type="text" placeholder="Slug" required
                        className="bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    />
                    <textarea
                        placeholder="Description" required
                        className="bg-slate-800 border-none rounded p-3 text-white col-span-2"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                    <select
                        className="bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                        <option value="COURSE">Course</option>
                        <option value="APP">App</option>
                    </select>
                    <input
                        type="number" placeholder="Price" required
                        className="bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    />
                    <select
                        className="bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.categoryId}
                        onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>

                    <button type="submit" className="col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded">
                        Create Product
                    </button>
                </form>
            </div>

            <div className="space-y-3">
                {loading ? <Loader2 className="animate-spin" /> : products.map(p => (
                    <div key={p.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between items-center group hover:border-indigo-500 transition">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-slate-800 rounded-lg">
                                <Box size={24} className="text-indigo-400" />
                            </div>
                            <div>
                                <p className="font-bold">{p.title}</p>
                                <p className="text-xs text-slate-500 uppercase">{p.type} • ${p.price}</p>
                            </div>
                        </div>
                        <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">
                            {p.category.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}
