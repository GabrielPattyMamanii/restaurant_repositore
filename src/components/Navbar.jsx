import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar({ onOpenCart }) {
    const location = useLocation()
    const { count } = useCart()
    const isAdmin = location.pathname.startsWith('/admin')

    return (
        <header className="sticky top-0 z-50 bg-madera shadow-md">
            <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🏺</span>
                    <div className="leading-tight">
                        <p className="text-crema font-black text-lg leading-none">La Huaca</p>
                        <p className="text-mostaza text-xs font-semibold tracking-wider uppercase">Restaurante Peruano</p>
                    </div>
                </Link>

                {/* Mode toggle + cart */}
                <div className="flex items-center gap-2">
                    {isAdmin ? (
                        <Link
                            to="/"
                            className="flex items-center gap-1.5 bg-crema text-madera text-sm font-bold px-3 py-1.5 rounded-full hover:bg-mostaza hover:text-white transition-colors"
                        >
                            <span>🍽️</span> Cliente
                        </Link>
                    ) : (
                        <>
                            <button
                                id="cart-button"
                                onClick={onOpenCart}
                                className="relative bg-terracota text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-terracota-light transition-colors shadow-soft"
                                aria-label="Abrir carrito"
                            >
                                🛒
                                {count > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-mostaza text-madera text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                                        {count}
                                    </span>
                                )}
                            </button>
                            <Link
                                to="/admin"
                                className="flex items-center gap-1.5 bg-crema-dark text-madera text-sm font-bold px-3 py-1.5 rounded-full hover:bg-mostaza hover:text-white transition-colors"
                            >
                                <span>⚙️</span> Admin
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
