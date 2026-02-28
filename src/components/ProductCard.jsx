import { useCart } from '../context/CartContext'

export default function ProductCard({ plato }) {
    const { dispatch } = useCart()

    return (
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden flex flex-col animate-fadeInUp hover:shadow-card transition-shadow duration-200">
            {/* Image */}
            <div className="relative">
                <img
                    src={plato.imagen}
                    alt={plato.nombre}
                    className="w-full h-40 object-cover"
                    loading="lazy"
                />
                {plato.popular && (
                    <span className="absolute top-2 left-2 bg-mostaza text-madera text-xs font-black px-2 py-0.5 rounded-full">
                        ⭐ Popular
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="p-4 flex flex-col flex-1 gap-2">
                <h3 className="font-extrabold text-madera text-base leading-tight">{plato.nombre}</h3>
                <p className="text-madera/60 text-xs leading-relaxed flex-1">{plato.descripcion}</p>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-2 gap-2">
                    <span className="text-terracota font-black text-xl">S/ {plato.precio}</span>
                    <button
                        id={`add-${plato.id}`}
                        onClick={() => dispatch({ type: 'ADD', plato })}
                        className="bg-terracota text-white font-bold text-sm px-4 py-2 rounded-xl hover:bg-terracota-light active:scale-95 transition-all duration-150 shadow-sm"
                    >
                        + Añadir
                    </button>
                </div>
            </div>
        </div>
    )
}
