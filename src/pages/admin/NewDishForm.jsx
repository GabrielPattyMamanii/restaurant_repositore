import { useState } from 'react'
import { categorias } from '../../data/mockData'
import { useNavigate } from 'react-router-dom'

export default function NewDishForm() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: 'entradas',
        popular: false,
    })
    const [preview, setPreview] = useState(null)
    const [guardado, setGuardado] = useState(false)
    const [dragging, setDragging] = useState(false)

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setDragging(false)
        const file = e.dataTransfer.files[0]
        if (file && file.type.startsWith('image/')) {
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleFileInput = (e) => {
        const file = e.target.files[0]
        if (file) setPreview(URL.createObjectURL(file))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setGuardado(true)
        setTimeout(() => { navigate('/admin/platos') }, 1500)
    }

    if (guardado) {
        return (
            <div className="flex flex-col items-center justify-center gap-4 pt-20 animate-scaleIn">
                <div className="text-6xl">✅</div>
                <h2 className="font-black text-xl text-madera">¡Plato guardado!</h2>
                <p className="text-madera/50 text-sm">Redirigiendo...</p>
            </div>
        )
    }

    return (
        <div className="space-y-5 pb-10">
            <div>
                <h1 className="font-black text-2xl text-madera">Nuevo Plato</h1>
                <p className="text-madera/50 text-sm">Completa la información del plato</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Photo Upload */}
                <div>
                    <label className="block font-bold text-madera text-sm mb-1.5">Foto del Plato</label>
                    <div
                        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl transition-colors overflow-hidden
              ${dragging ? 'border-terracota bg-terracota/5' : 'border-crema-dark bg-crema'}`}
                    >
                        {preview ? (
                            <div className="relative">
                                <img src={preview} alt="preview" className="w-full h-48 object-cover" />
                                <button
                                    type="button"
                                    onClick={() => setPreview(null)}
                                    className="absolute top-2 right-2 bg-black/50 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm hover:bg-black/70"
                                >
                                    ✕
                                </button>
                            </div>
                        ) : (
                            <label className="flex flex-col items-center justify-center gap-2 py-10 cursor-pointer">
                                <span className="text-4xl">📸</span>
                                <p className="font-bold text-madera/60 text-sm text-center">
                                    Arrastrá una imagen aquí<br />
                                    <span className="text-terracota underline">o hacé clic para seleccionar</span>
                                </p>
                                <input type="file" accept="image/*" className="hidden" onChange={handleFileInput} />
                            </label>
                        )}
                    </div>
                </div>

                {/* Nombre */}
                <div>
                    <label className="block font-bold text-madera text-sm mb-1.5" htmlFor="nombre">Nombre del Plato</label>
                    <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        required
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder="Ej: Ceviche Clásico"
                        className="w-full border border-crema-dark rounded-xl px-4 py-3 text-madera font-semibold text-sm focus:outline-none focus:border-terracota bg-white placeholder-madera/30 transition-colors"
                    />
                </div>

                {/* Descripción */}
                <div>
                    <label className="block font-bold text-madera text-sm mb-1.5" htmlFor="descripcion">Descripción</label>
                    <textarea
                        id="descripcion"
                        name="descripcion"
                        required
                        value={form.descripcion}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Describe el plato con sus ingredientes principales..."
                        className="w-full border border-crema-dark rounded-xl px-4 py-3 text-madera font-semibold text-sm focus:outline-none focus:border-terracota bg-white placeholder-madera/30 resize-none transition-colors"
                    />
                </div>

                {/* Precio + Categoría */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block font-bold text-madera text-sm mb-1.5" htmlFor="precio">Precio (S/)</label>
                        <input
                            id="precio"
                            name="precio"
                            type="number"
                            required
                            min="1"
                            value={form.precio}
                            onChange={handleChange}
                            placeholder="0.00"
                            className="w-full border border-crema-dark rounded-xl px-4 py-3 text-madera font-semibold text-sm focus:outline-none focus:border-terracota bg-white placeholder-madera/30 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block font-bold text-madera text-sm mb-1.5" htmlFor="categoria">Categoría</label>
                        <select
                            id="categoria"
                            name="categoria"
                            value={form.categoria}
                            onChange={handleChange}
                            className="w-full border border-crema-dark rounded-xl px-4 py-3 text-madera font-semibold text-sm focus:outline-none focus:border-terracota bg-white transition-colors"
                        >
                            {categorias.map(c => (
                                <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Popular toggle */}
                <label className="flex items-center gap-3 bg-white rounded-xl p-4 border border-crema-dark cursor-pointer hover:border-terracota transition-colors">
                    <div className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${form.popular ? 'bg-terracota' : 'bg-crema-dark'}`}>
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.popular ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        <input type="checkbox" name="popular" checked={form.popular} onChange={handleChange} className="hidden" />
                    </div>
                    <div>
                        <p className="font-bold text-madera text-sm">Marcar como popular ⭐</p>
                        <p className="text-madera/50 text-xs">Se mostrará con una insignia en el menú</p>
                    </div>
                </label>

                {/* Submit */}
                <button
                    type="submit"
                    id="guardar-plato-btn"
                    className="w-full bg-terracota text-white font-black py-4 rounded-2xl hover:bg-terracota-light active:scale-95 transition-all text-base shadow-card"
                >
                    Guardar Plato 🍽️
                </button>
            </form>
        </div>
    )
}
