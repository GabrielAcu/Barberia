import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header({ onBookClick }) {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-solid border-white/10 bg-background-dark/80 backdrop-blur-md">
            <div className="flex items-center justify-between px-6 md:px-20 py-4">
                <div className="flex items-center gap-8">
                    <nav className="hidden md:flex items-center gap-6">
                        <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#servicios">Servicios</a>
                        <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#nosotros">Nosotros</a>
                    </nav>
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                        className="md:hidden text-white hover:text-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-3xl">{menuOpen ? 'close' : 'menu'}</span>
                    </button>
                </div>

                <a href="#inicio" className="flex items-center gap-4 text-white group">
                    <div className="flex flex-col items-center">
                        <span className="material-symbols-outlined text-primary text-4xl mb-[-8px]">content_cut</span>
                        <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight">BARBERÍA</h2>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gold-accent font-bold">Estilo Tradicional</p>
                    </div>
                </a>

                <div className="flex items-center gap-6">
                    <nav className="hidden md:flex items-center gap-6">
                        <a className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#contacto">Contacto</a>
                        <Link className="text-gold-accent hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest" to="/urban">
                            Urban
                        </Link>
                    </nav>
                    <button
                        type="button"
                        onClick={onBookClick}
                        className="flex min-w-[110px] md:min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 md:px-6 bg-primary text-white text-xs md:text-sm font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow-lg shadow-primary/20"
                    >
                        Reservar
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-4 px-6 pb-6 pt-2 border-t border-white/10 bg-background-dark/95">
                    <a onClick={() => setMenuOpen(false)} className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#servicios">Servicios</a>
                    <a onClick={() => setMenuOpen(false)} className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#nosotros">Nosotros</a>
                    <a onClick={() => setMenuOpen(false)} className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest" href="#contacto">Contacto</a>
                    <Link onClick={() => setMenuOpen(false)} className="text-gold-accent hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest" to="/urban">
                        Ver versión Urban →
                    </Link>
                </nav>
            )}
        </header>
    )
}
