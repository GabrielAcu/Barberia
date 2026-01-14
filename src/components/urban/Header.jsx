import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-background-dark/80 border-b border-white/5">
            <div className="flex items-center gap-2 group cursor-pointer">
                <span className="material-symbols-outlined text-primary text-3xl">content_cut</span>
                <span className="text-xl font-black uppercase tracking-tighter">Urban <span className="text-primary">Cuts</span></span>
            </div>
            <nav className="hidden md:flex items-center gap-10">
                <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/">Classic</Link>
                <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/urban">Inicio</Link>
                <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Estilos</a>
                <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Servicios</a>
                <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Ubicación</a>
            </nav>
            <button className="bg-primary hover:bg-primary/80 text-white px-6 py-2.5 rounded-lg text-sm font-black uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                Reservar Cita
            </button>
        </header>
    )
}
