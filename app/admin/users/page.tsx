'use client'

import { useState, useEffect } from 'react'
import { Loader2, Plus } from 'lucide-react'

export default function AdminUsersPage() {
    const [users, setUsers] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'USER' })

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        const res = await fetch('/api/admin/users')
        if (res.ok) {
            const data = await res.json()
            setUsers(data)
        }
        setLoading(false)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const res = await fetch('/api/admin/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        if (res.ok) {
            fetchUsers()
            setFormData({ fullName: '', email: '', password: '', role: 'USER' })
            alert('User created!')
        } else {
            alert('Error creating user')
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">User Management</h2>

            {/* Create Form */}
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8 max-w-2xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20} /> New User</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text" placeholder="Full Name" required
                        className="w-full bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                    <input
                        type="email" placeholder="Email" required
                        className="w-full bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <input
                        type="password" placeholder="Temporary Password" required
                        className="w-full bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <select
                        className="w-full bg-slate-800 border-none rounded p-3 text-white"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    >
                        <option value="USER">User</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded w-full">
                        Create User
                    </button>
                </form>
            </div>

            {/* List */}
            <div className="grid gap-4">
                {loading ? <Loader2 className="animate-spin" /> : users.map(user => (
                    <div key={user.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                        <div>
                            <p className="font-bold text-lg">{user.fullName}</p>
                            <p className="text-slate-400 text-sm">{user.email}</p>
                        </div>
                        <div>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                {user.role}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
