import React from 'react'

export default function Footer() {
    return (
        <footer className="w-full bg-background-dark py-12 px-6 border-t border-white/5">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="flex flex-col items-center md:items-start">
                    <div className="flex flex-col items-center md:items-start mb-6">
                        <span className="material-symbols-outlined text-primary text-4xl">content_cut</span>
                        <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight">BARBERÍA</h2>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gold-accent font-bold">Clásico</p>
                    </div>
                    <p className="text-gray-500 text-sm text-center md:text-left"> Diseños Sofisticados para Personas sofisticadas.</p>
                </div>
                <div className="text-center md:text-left">
                    <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-6">Visitanos</h4>
                    <p className="text-gray-400 mb-2">Av. Mitre 406</p>
                    <p className="text-gray-400 mb-6">Quilmes Centro, Quilmes</p>
                    <div className="flex justify-center md:justify-start gap-4">
                        <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                            <span className="material-symbols-outlined text-sm">public</span>
                        </a>
                        <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                            <span className="material-symbols-outlined text-sm">alternate_email</span>
                        </a>
                        <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                            <span className="material-symbols-outlined text-sm"> <img src="/assets/svg/instagram.svg" alt="Instagram" className="w-6 h-6" /> </span>
                        </a>
                        <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                            <span className="material-symbols-outlined text-sm"> <img src="/assets/svg/whatsapp.svg" alt="Whatsapp" className="w-6 h-6" /> </span>
                        </a>
                    </div>
                </div>
                <div className="text-center md:text-left">
                    <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-6">Horarios</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                        <span>Lunes - Viernes</span>
                        <span>10am - 7pm</span>
                        <span>Sábados</span>
                        <span>11am - 6pm</span>
                        <span>Domingos</span>
                        <span>Cerrado</span>
                    </div>
                </div>
            </div>
            <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs uppercase tracking-widest">
                © 2024 Barbería Classic. All rights reserved.
            </div>
        </footer>
    )
}
