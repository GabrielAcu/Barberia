import React from 'react'

export default function CTA({ onBookClick }) {
    return (
        <section className="w-full bg-charcoal wood-texture py-20 px-6 border-y border-white/5">
            <div className="max-w-[960px] mx-auto text-center">
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 italic">¿Estás listo para cambiar tu apariencia?</h2>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button
                        type="button"
                        onClick={onBookClick}
                        className="bg-primary text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-primary/30"
                    >
                        Reservá tu turno
                    </button>
                    <a
                        href="#servicios"
                        className="bg-white/10 backdrop-blur text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-white/20 transition-all border border-white/10"
                    >
                        Ver menú
                    </a>
                </div>
            </div>
        </section>
    )
}
