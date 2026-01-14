import React from 'react'

export default function Header() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-solid border-white/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
            <div className="flex items-center gap-8">
                <nav className="hidden md:flex items-center gap-6">
                    <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#">Servicios</a>
                    <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#">Galeria</a>
                </nav>
            </div>
            <div className="flex items-center gap-4 text-white group">
                <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-[-8px]">content_cut</span>
                    <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight">BARBERÍA</h2>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-gold-accent font-bold"> Estilo Tradicional</p>
                </div>
            </div>
            <div className="flex items-center gap-8">
                <nav className="hidden md:flex items-center gap-6">
                    <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#">Barberos</a>
                    <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#">Contacto</a>
                </nav>
                <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow-lg shadow-primary/20">
                    Reservar
                </button>
            </div>
        </header>
    )
}
