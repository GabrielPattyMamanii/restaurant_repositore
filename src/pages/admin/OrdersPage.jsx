import { useState } from 'react'
import { pedidosMock } from '../../data/mockData'

const ESTADOS = ['todos', 'pendiente', 'en cocina', 'listo', 'entregado', 'confirmado']

const estadoColor = {
    pendiente: 'bg-yellow-100 text-yellow-700',
    'en cocina': 'bg-orange-100 text-orange-700',
    listo: 'bg-green-100 text-green-700',
    entregado: 'bg-madera/10 text-madera/60',
    confirmado: 'bg-blue-100 text-blue-700',
}

export default function OrdersPage() {
    const [pedidos, setPedidos] = useState(pedidosMock)
    const [filtro, setFiltro] = useState('todos')

    const pedidosFiltrados = filtro === 'todos'
        ? pedidos
        : pedidos.filter(p => p.estado === filtro)

    const totalIngresos = pedidos.reduce((sum, p) =>
        sum + (p.tipoPago === 'total' ? p.total : Math.ceil(p.total * 0.5)), 0)

    const handleEstado = (id, nuevoEstado) => {
        setPedidos(prev => prev.map(p => p.id === id ? { ...p, estado: nuevoEstado } : p))
    }

    return (
        <div className="space-y-5 pb-10">
            <div>
                <h1 className="font-black text-2xl text-madera">Pedidos</h1>
                <p className="text-madera/50 text-sm">{pedidos.length} pedidos · S/ {totalIngresos} recaudados</p>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl shadow-soft p-3 text-center">
                    <p className="font-black text-terracota text-xl">{pedidos.filter(p => p.tipoPago === 'total').length}</p>
                    <p className="text-madera/60 text-xs">Pago Total</p>
                </div>
                <div className="bg-white rounded-xl shadow-soft p-3 text-center">
                    <p className="font-black text-mostaza text-xl">{pedidos.filter(p => p.tipoPago === 'seña').length}</p>
                    <p className="text-madera/60 text-xs">Con Seña</p>
                </div>
                <div className="bg-white rounded-xl shadow-soft p-3 text-center">
                    <p className="font-black text-madera text-xl">S/ {totalIngresos}</p>
                    <p className="text-madera/60 text-xs">Recaudado</p>
                </div>
            </div>

            {/* Filter */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {ESTADOS.map(e => (
                    <button
                        key={e}
                        onClick={() => setFiltro(e)}
                        className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold capitalize transition-colors flex-shrink-0
              ${filtro === e ? 'bg-madera text-crema' : 'bg-white text-madera/60 border border-crema-dark hover:border-madera'}`}
                    >
                        {e}
                    </button>
                ))}
            </div>

            {/* Orders list */}
            <div className="space-y-3">
                {pedidosFiltrados.map(pedido => (
                    <div key={pedido.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-crema-dark">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-black text-madera">{pedido.id}</span>
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${estadoColor[pedido.estado]}`}>
                                        {pedido.estado}
                                    </span>
                                </div>
                                <p className="text-madera/60 text-xs mt-0.5">{pedido.cliente} · {pedido.hora}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-terracota">S/ {pedido.total}</p>
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                  ${pedido.tipoPago === 'total' ? 'bg-green-100 text-green-700' : 'bg-mostaza/20 text-mostaza-dark'}`}>
                                    {pedido.tipoPago === 'total' ? '💳 Pago Total' : '🤝 Seña 50%'}
                                </span>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="px-4 py-3 space-y-1">
                            {pedido.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                    <span className="text-madera/70">{item.nombre} × {item.cantidad}</span>
                                    <span className="font-bold text-madera">S/ {item.precio * item.cantidad}</span>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="px-4 pb-3 flex items-center gap-2">
                            <p className="text-xs text-madera/40 flex-1">Cambiar estado:</p>
                            {['en cocina', 'listo', 'entregado'].map(e => (
                                <button
                                    key={e}
                                    onClick={() => handleEstado(pedido.id, e)}
                                    disabled={pedido.estado === e}
                                    className={`text-xs font-bold px-2.5 py-1 rounded-lg capitalize transition-colors
                    ${pedido.estado === e
                                            ? 'bg-terracota text-white cursor-default'
                                            : 'bg-crema-dark text-madera hover:bg-terracota hover:text-white'}`}
                                >
                                    {e}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
