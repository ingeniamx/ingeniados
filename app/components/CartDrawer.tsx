'use client'

import { useCartStore } from '@/lib/store'
import { Trash2, ShoppingCart, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function CartDrawer() {
    const { items, removeItem, total, clearCart } = useCartStore()
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleCheckout = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productIds: items.map(i => i.id) }),
            })

            if (res.ok) {
                clearCart()
                alert('Purchase Successful!')
                window.location.href = '/dashboard' // Force refresh
            } else {
                alert('Checkout Failed')
            }
        } catch (error) {
            console.error(error)
            alert('An error occurred')
        } finally {
            setLoading(false)
        }
    }

    if (items.length === 0) return null

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition flex items-center gap-2"
            >
                <ShoppingCart size={24} />
                <span className="font-bold">{items.length}</span>
            </button>

            {isOpen && (
                <div className="absolute bottom-16 right-0 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-4 text-white">
                    <h3 className="font-bold text-lg mb-4">Your Cart</h3>
                    <div className="max-h-60 overflow-y-auto space-y-3 mb-4">
                        {items.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-slate-800 p-2 rounded">
                                <div className="text-sm">
                                    <p className="font-medium truncate w-40">{item.title}</p>
                                    <p className="text-indigo-400">${item.price}</p>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-slate-700 pt-3 flex justify-between items-center mb-4">
                        <span className="text-gray-400">Total:</span>
                        <span className="text-xl font-bold">${total()}</span>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={loading}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded transition flex justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Checkout'}
                    </button>
                </div>
            )}
        </div>
    )
}
