import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header({ onBookClick }) {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background-dark/80 border-b border-white/5">
            <div className="flex items-center justify-between px-6 py-4 md:px-12">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                        className="md:hidden text-white hover:text-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-3xl">{menuOpen ? 'close' : 'menu'}</span>
                    </button>
                    <a href="#inicio" className="flex items-center gap-2 group cursor-pointer">
                        <span className="material-symbols-outlined text-primary text-3xl">content_cut</span>
                        <span className="text-xl font-black uppercase tracking-tighter">Urban <span className="text-primary">Cuts</span></span>
                    </a>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    <Link className="text-sm font-bold uppercase tracking-widest text-gold-accent hover:text-primary transition-colors" to="/">Classic</Link>
                    <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#inicio">Inicio</a>
                    <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#estilos">Estilos</a>
                    <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#servicios">Servicios</a>
                    <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#ubicacion">Ubicación</a>
                </nav>
                <button
                    type="button"
                    onClick={onBookClick}
                    className="bg-primary hover:bg-primary/80 text-white px-4 md:px-6 py-2.5 rounded-lg text-xs md:text-sm font-black uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                >
                    Reservar Cita
                </button>
            </div>

            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-4 px-6 pb-6 pt-2 border-t border-white/10 bg-background-dark/95">
                    <Link onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest text-gold-accent hover:text-primary transition-colors" to="/">← Ver versión Classic</Link>
                    <a onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#inicio">Inicio</a>
                    <a onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#estilos">Estilos</a>
                    <a onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#servicios">Servicios</a>
                    <a onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#ubicacion">Ubicación</a>
                </nav>
            )}
        </header>
    )
}
