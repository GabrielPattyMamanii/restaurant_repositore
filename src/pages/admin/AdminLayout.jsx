import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
    { to: '/admin/platos', label: 'Platos', emoji: '🍽️' },
    { to: '/admin/pedidos', label: 'Pedidos', emoji: '📋' },
    { to: '/admin/nuevo', label: 'Nuevo Plato', emoji: '➕' },
]

export default function AdminLayout() {
    return (
        <div className="max-w-2xl mx-auto min-h-screen pb-24 md:pb-0 md:flex md:gap-0">
            {/* Sidebar — Desktop */}
            <aside className="hidden md:flex flex-col w-56 flex-shrink-0 bg-madera text-crema min-h-screen sticky top-16 pt-6 pb-10">
                <p className="text-mostaza text-xs font-black uppercase tracking-widest px-5 mb-4">Panel Admin</p>
                <nav className="space-y-1 px-3">
                    {navItems.map(({ to, label, emoji }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors
                ${isActive ? 'bg-terracota text-white' : 'text-crema/70 hover:bg-madera-light hover:text-crema'}`
                            }
                        >
                            <span>{emoji}</span> {label}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 px-4 pt-6">
                <Outlet />
            </main>

            {/* Bottom Nav — Mobile */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-madera border-t border-madera-light flex z-40 shadow-2xl">
                {navItems.map(({ to, label, emoji }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/admin'}
                        className={({ isActive }) =>
                            `flex-1 flex flex-col items-center justify-center py-3 text-xs font-bold gap-0.5 transition-colors
              ${isActive ? 'text-mostaza' : 'text-crema/50 hover:text-crema'}`
                        }
                    >
                        <span className="text-xl">{emoji}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>
        </div>
    )
}
