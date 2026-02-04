export default function AdminDashboard() {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-slate-400 text-sm font-medium">Total Users</h3>
                    <p className="text-3xl font-bold mt-2 text-white">---</p>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-slate-400 text-sm font-medium">Active Products</h3>
                    <p className="text-3xl font-bold mt-2 text-white">---</p>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-slate-400 text-sm font-medium">Recent Sales</h3>
                    <p className="text-3xl font-bold mt-2 text-white">---</p>
                </div>
            </div>

            <div className="mt-8 p-6 bg-slate-900 rounded-xl border border-slate-800">
                <p className="text-slate-400">Select a module from the sidebar to manage content.</p>
            </div>
        </div>
    )
}
