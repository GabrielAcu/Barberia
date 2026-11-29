import React from 'react'

export default function Hero() {
    return (
        <section id="inicio" className="brick-bg min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
            <div className="relative mb-8">
                {/* Large Neon Graphic Center */}
                <div className="flex flex-col items-center">
                    <div className="size-32 md:size-48 mb-6 text-primary neon-glow">
                        <svg className="drop-shadow-[0_0_15px_rgba(212,17,50,0.8)]" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                        </svg>
                    </div>
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none neon-glow mb-4">
                        URBAN<br />CUTS
                    </h1>
                </div>
            </div>
            <p className="text-lg md:text-2xl font-light text-white/70 max-w-2xl mx-auto uppercase tracking-[0.2em] mb-10">
                Estilo Urbano. Cortes Precisos. Energía Pura.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <a
                    href="#estilos"
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-white hover:text-background-dark transition-all"
                >
                    Ver Estilos
                </a>
                <a
                    href="#servicios"
                    className="bg-primary text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-primary/80 transition-all"
                >
                    Nuestros Servicios
                </a>
            </div>
        </section>
    )
}
