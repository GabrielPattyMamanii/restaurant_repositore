export default function CategorySlider({ categorias, activa, onSelect }) {
    return (
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-4 px-4">
            {categorias.map((cat) => {
                const selected = cat.id === activa
                return (
                    <button
                        key={cat.id}
                        id={`cat-${cat.id}`}
                        onClick={() => onSelect(cat.id)}
                        className={`flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 shadow-sm flex-shrink-0
              ${selected
                                ? 'bg-terracota text-white shadow-card scale-105'
                                : 'bg-white text-madera border border-crema-dark hover:border-terracota hover:text-terracota'
                            }`}
                    >
                        <span className="text-base">{cat.emoji}</span>
                        {cat.label}
                    </button>
                )
            })}
        </div>
    )
}
