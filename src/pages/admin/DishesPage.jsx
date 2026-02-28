import { useState } from 'react'
import { platos as platosIniciales } from '../../data/mockData'
import { useNavigate } from 'react-router-dom'

export default function DishesPage() {
    const [platos, setPlatos] = useState(platosIniciales)
    const navigate = useNavigate()

    const handleEliminar = (id) => {
        if (window.confirm('¿Eliminar este plato?')) {
            setPlatos(prev => prev.filter(p => p.id !== id))
        }
    }

    return (
        <div className="space-y-5 pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-black text-2xl text-madera">Platos del Menú</h1>
                    <p className="text-madera/50 text-sm">{platos.length} platos activos</p>
                </div>
                <button
                    onClick={() => navigate('/admin/nuevo')}
                    className="bg-terracota text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-terracota-light transition-colors shadow-card"
                >
                    + Nuevo
                </button>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-4 gap-2">
                {['Entradas', 'Platos de Fondo', 'Postres', 'Bebidas'].map((cat, i) => {
                    const cats = ['entradas', 'fondos', 'postres', 'bebidas']
                    const n = platos.filter(p => p.categoria === cats[i]).length
                    return (
                        <div key={cat} className="bg-white rounded-xl shadow-soft p-3 text-center">
                            <p className="font-black text-terracota text-xl">{n}</p>
                            <p className="text-madera/60 text-xs leading-tight">{cat}</p>
                        </div>
                    )
                })}
            </div>

            {/* Dish list */}
            <div className="space-y-3">
                {platos.map(plato => (
                    <div
                        key={plato.id}
                        className="bg-white rounded-2xl shadow-soft flex items-center gap-4 p-3 hover:shadow-card transition-shadow"
                    >
                        <img
                            src={plato.imagen}
                            alt={plato.nombre}
                            className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="font-extrabold text-madera leading-tight truncate">{plato.nombre}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs bg-crema text-madera/60 px-2 py-0.5 rounded-full capitalize">
                                    {plato.categoria}
                                </span>
                                {plato.popular && (
                                    <span className="text-xs bg-mostaza/20 text-mostaza-dark px-2 py-0.5 rounded-full font-bold">
                                        ⭐ Popular
                                    </span>
                                )}
                            </div>
                            <p className="font-black text-terracota text-sm mt-1">S/ {plato.precio}</p>
                        </div>
                        <div className="flex flex-col gap-1.5 flex-shrink-0">
                            <button
                                id={`edit-${plato.id}`}
                                onClick={() => navigate('/admin/nuevo')}
                                className="text-xs bg-crema-dark text-madera font-bold px-3 py-1.5 rounded-lg hover:bg-mostaza hover:text-white transition-colors"
                            >
                                ✏️ Editar
                            </button>
                            <button
                                id={`del-${plato.id}`}
                                onClick={() => handleEliminar(plato.id)}
                                className="text-xs bg-terracota/10 text-terracota font-bold px-3 py-1.5 rounded-lg hover:bg-terracota hover:text-white transition-colors"
                            >
                                🗑️ Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
