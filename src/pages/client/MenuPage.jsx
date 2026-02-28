import { useState } from 'react'
import { platos, categorias } from '../../data/mockData'
import CategorySlider from '../../components/CategorySlider'
import ProductCard from '../../components/ProductCard'

export default function MenuPage() {
    const [categoriaActiva, setCategoriaActiva] = useState('entradas')

    const platosFiltrados = platos.filter(p => p.categoria === categoriaActiva)

    return (
        <main className="max-w-2xl mx-auto pb-28">
            {/* Hero Banner */}
            <div
                className="relative h-52 bg-cover bg-center flex items-end px-5 pb-6"
                style={{
                    backgroundImage: `linear-gradient(to top, rgba(74,44,42,0.85) 0%, rgba(74,44,42,0.2) 60%, transparent 100%),
            url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop')`,
                }}
            >
                <div className="text-white">
                    <p className="text-mostaza font-bold text-sm uppercase tracking-widest">🇵🇪 Bienvenido a</p>
                    <h1 className="font-black text-3xl leading-tight">La Huaca</h1>
                    <p className="text-crema/80 text-sm mt-0.5">Sabores auténticos del Perú</p>
                </div>
            </div>

            {/* Category Slider */}
            <section aria-label="Categorías del menú">
                <CategorySlider
                    categorias={categorias}
                    activa={categoriaActiva}
                    onSelect={setCategoriaActiva}
                />
            </section>

            {/* Section header */}
            <div className="px-4 mb-3">
                <h2 className="font-extrabold text-madera text-lg">
                    {categorias.find(c => c.id === categoriaActiva)?.emoji}{' '}
                    {categorias.find(c => c.id === categoriaActiva)?.label}
                </h2>
                <p className="text-madera/50 text-sm">{platosFiltrados.length} platos disponibles</p>
            </div>

            {/* Product grid */}
            <section
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4"
                aria-label="Lista de platos"
            >
                {platosFiltrados.map(plato => (
                    <ProductCard key={plato.id} plato={plato} />
                ))}
            </section>
        </main>
    )
}
