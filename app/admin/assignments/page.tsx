'use client'

import { useState, useEffect } from 'react'
import { Loader2, ShieldCheck, Check } from 'lucide-react'

export default function AdminAssignmentsPage() {
    const [users, setUsers] = useState<any[]>([])
    const [products, setProducts] = useState<any[]>([])
    const [assignments, setAssignments] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedUser, setSelectedUser] = useState('')
    const [selectedProduct, setSelectedProduct] = useState('')

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const [uRes, pRes, aRes] = await Promise.all([
            fetch('/api/admin/users'),
            fetch('/api/admin/products'),
            fetch('/api/admin/assignments')
        ])
        if (uRes.ok) setUsers(await uRes.json())
        if (pRes.ok) setProducts(await pRes.json())
        if (aRes.ok) setAssignments(await aRes.json())
        setLoading(false)
    }

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedUser || !selectedProduct) return

        const res = await fetch('/api/admin/assignments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: selectedUser, productId: selectedProduct })
        })

        if (res.ok) {
            alert('Assigned successfully')
            fetchData() // Refresh list
        } else {
            const err = await res.json()
            alert(err.error || 'Failed')
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Access Control & Sales</h2>

            {/* Assignment Form */}
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8 max-w-2xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-emerald-400">
                    <ShieldCheck size={20} /> Manual Assignment
                </h3>
                <form onSubmit={handleAssign} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-slate-400 mb-1 block">User</label>
                            <select
                                className="w-full bg-slate-800 border-none rounded p-3 text-white"
                                value={selectedUser}
                                onChange={(e) => setSelectedUser(e.target.value)}
                            >
                                <option value="">Select User</option>
                                {users.map(u => <option key={u.id} value={u.id}>{u.fullName}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-slate-400 mb-1 block">Product</label>
                            <select
                                className="w-full bg-slate-800 border-none rounded p-3 text-white"
                                value={selectedProduct}
                                onChange={(e) => setSelectedProduct(e.target.value)}
                            >
                                <option value="">Select Product</option>
                                {products.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded flex justify-center items-center gap-2">
                        <Check size={18} /> Grant Access
                    </button>
                </form>
            </div>

            {/* Recent Assignments / Sales */}
            <h3 className="text-xl font-bold mb-4">Recent Access Grants</h3>
            <div className="space-y-2">
                {loading ? <Loader2 className="animate-spin" /> : assignments.map(a => (
                    <div key={a.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between text-sm">
                        <div>
                            <span className="font-bold text-slate-200">{a.user.fullName}</span>
                            <span className="text-slate-500"> recieved access to </span>
                            <span className="font-bold text-indigo-400">{a.product.title}</span>
                        </div>
                        <div className="text-slate-500 text-xs">
                            {a.assignedBy ? `By Admin (${a.admin?.fullName})` : 'Self Purchased'}
                            <span className="ml-2 opacity-50">{new Date(a.assignedAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
