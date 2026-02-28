import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CartDrawer({ isOpen, onClose }) {
    const { items, total, dispatch } = useCart()
    const navigate = useNavigate()

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
                    onClick={onClose}
                />
            )}

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Header */}
                <div className="bg-madera text-crema px-5 py-4 flex items-center justify-between flex-shrink-0">
                    <div>
                        <h2 className="font-black text-lg">🛒 Tu Pedido</h2>
                        <p className="text-crema/60 text-xs">{items.length} {items.length === 1 ? 'plato' : 'platos'}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-crema/70 hover:text-crema text-2xl leading-none"
                        aria-label="Cerrar carrito"
                    >
                        ✕
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center gap-3 text-madera/40">
                            <span className="text-6xl">🍽️</span>
                            <p className="font-semibold">Tu carrito está vacío</p>
                            <p className="text-sm">Agrega platos desde el menú</p>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 bg-crema rounded-xl p-3">
                                <img src={item.imagen} alt={item.nombre} className="w-14 h-14 object-cover rounded-lg flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-madera text-sm leading-tight truncate">{item.nombre}</p>
                                    <p className="text-terracota font-bold text-sm">S/ {item.precio}</p>
                                </div>
                                {/* Quantity controls */}
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, cantidad: item.cantidad - 1 })}
                                        className="w-7 h-7 rounded-full bg-crema-dark hover:bg-terracota hover:text-white font-bold text-sm flex items-center justify-center transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="w-5 text-center font-bold text-sm text-madera">{item.cantidad}</span>
                                    <button
                                        onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, cantidad: item.cantidad + 1 })}
                                        className="w-7 h-7 rounded-full bg-terracota text-white hover:bg-terracota-light font-bold text-sm flex items-center justify-center transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-crema-dark px-5 py-5 space-y-3 flex-shrink-0 bg-white">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-madera/70">Subtotal</span>
                            <span className="font-black text-xl text-terracota">S/ {total}</span>
                        </div>
                        <button
                            id="checkout-btn"
                            onClick={() => { onClose(); navigate('/checkout') }}
                            className="w-full bg-terracota text-white font-black py-3.5 rounded-2xl hover:bg-terracota-light active:scale-95 transition-all text-base shadow-card"
                        >
                            Ir al Checkout →
                        </button>
                    </div>
                )}
            </div>
        </>
    )
}
