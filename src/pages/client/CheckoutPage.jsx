import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutPage() {
    const { items, total, dispatch } = useCart()
    const navigate = useNavigate()
    const [pagado, setPagado] = useState(null) // 'total' | 'seña'
    const [confirmado, setConfirmado] = useState(false)

    const handlePago = (tipo) => {
        setPagado(tipo)
        setTimeout(() => {
            setConfirmado(true)
        }, 400)
    }

    if (confirmado) {
        const monto = pagado === 'total' ? total : Math.ceil(total * 0.5)
        return (
            <div className="max-w-md mx-auto px-5 pt-16 pb-28 text-center flex flex-col items-center gap-5 animate-scaleIn">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-5xl">
                    ✅
                </div>
                <div>
                    <h2 className="font-black text-2xl text-madera">¡Pedido Confirmado!</h2>
                    <p className="text-madera/60 mt-1">
                        {pagado === 'total' ? 'Pagaste el total' : 'Pagaste una seña del 50%'}
                    </p>
                </div>
                <div className="bg-crema rounded-2xl p-5 w-full text-left space-y-2">
                    <p className="font-bold text-madera">Resumen del pago:</p>
                    <div className="flex justify-between text-sm text-madera/70">
                        <span>Total del pedido</span>
                        <span className="font-bold text-madera">S/ {total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-madera/70">{pagado === 'total' ? 'Monto pagado' : 'Seña abonada (50%)'}</span>
                        <span className="font-black text-terracota text-lg">S/ {monto}</span>
                    </div>
                    {pagado === 'seña' && (
                        <div className="flex justify-between text-sm text-madera/60 border-t border-crema-dark pt-2 mt-1">
                            <span>Saldo pendiente</span>
                            <span className="font-bold">S/ {total - monto}</span>
                        </div>
                    )}
                </div>
                <button
                    onClick={() => { dispatch({ type: 'CLEAR' }); navigate('/') }}
                    className="w-full bg-terracota text-white font-black py-3.5 rounded-2xl hover:bg-terracota-light transition-colors shadow-card"
                >
                    Volver al Menú
                </button>
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="max-w-md mx-auto px-5 pt-20 text-center space-y-4">
                <span className="text-6xl">🛒</span>
                <h2 className="font-bold text-xl text-madera">Tu carrito está vacío</h2>
                <button onClick={() => navigate('/')} className="bg-terracota text-white font-bold px-6 py-3 rounded-2xl hover:bg-terracota-light transition-colors">
                    Ir al Menú
                </button>
            </div>
        )
    }

    return (
        <main className="max-w-md mx-auto px-4 pt-6 pb-28 space-y-6">
            <h1 className="font-black text-2xl text-madera">Checkout</h1>

            {/* Order Summary */}
            <section className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <div className="bg-crema px-4 py-3 border-b border-crema-dark">
                    <h2 className="font-extrabold text-madera">Tu Pedido</h2>
                </div>
                <div className="divide-y divide-crema-dark">
                    {items.map(item => (
                        <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                            <img src={item.imagen} alt={item.nombre} className="w-12 h-12 object-cover rounded-lg" />
                            <div className="flex-1">
                                <p className="font-bold text-madera text-sm">{item.nombre}</p>
                                <p className="text-madera/50 text-xs">x{item.cantidad}</p>
                            </div>
                            <p className="font-bold text-terracota">S/ {item.precio * item.cantidad}</p>
                        </div>
                    ))}
                </div>
                <div className="px-4 py-3 bg-crema flex justify-between items-center border-t border-crema-dark">
                    <span className="font-bold text-madera">Total</span>
                    <span className="font-black text-xl text-terracota">S/ {total}</span>
                </div>
            </section>

            {/* Payment Options */}
            <section>
                <h2 className="font-extrabold text-madera text-lg mb-3">Opciones de Pago</h2>
                <div className="space-y-3">
                    {/* Pay total */}
                    <button
                        id="pay-total-btn"
                        onClick={() => handlePago('total')}
                        className={`w-full bg-white rounded-2xl shadow-soft p-5 text-left border-2 hover:border-terracota transition-colors group
              ${pagado === 'total' ? 'border-terracota bg-terracota/5' : 'border-transparent'}`}
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-terracota/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-terracota/20 transition-colors">
                                💳
                            </div>
                            <div>
                                <p className="font-black text-madera text-base">Pagar el Total Ahora</p>
                                <p className="text-madera/60 text-sm mt-0.5">Confirmación inmediata de tu pedido</p>
                                <p className="font-black text-terracota text-xl mt-1">S/ {total}</p>
                            </div>
                        </div>
                    </button>

                    {/* Pay seña */}
                    <button
                        id="pay-seña-btn"
                        onClick={() => handlePago('seña')}
                        className={`w-full bg-white rounded-2xl shadow-soft p-5 text-left border-2 hover:border-mostaza transition-colors group
              ${pagado === 'seña' ? 'border-mostaza bg-mostaza/5' : 'border-transparent'}`}
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-mostaza/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-mostaza/20 transition-colors">
                                🤝
                            </div>
                            <div>
                                <p className="font-black text-madera text-base">Pagar Seña (50%) para Reservar</p>
                                <p className="text-madera/60 text-sm mt-0.5">El saldo se paga al retirar tu pedido</p>
                                <p className="font-black text-mostaza text-xl mt-1">
                                    S/ {Math.ceil(total * 0.5)}{' '}
                                    <span className="text-madera/40 text-sm font-normal">/ S/ {total} total</span>
                                </p>
                            </div>
                        </div>
                    </button>
                </div>
            </section>
        </main>
    )
}
