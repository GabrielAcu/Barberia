import React from 'react'

export default function Location() {
    return (
        <section id="ubicacion" className="py-24 bg-background-dark">
            <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">Visítanos en el Centro</h2>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <span className="material-symbols-outlined text-primary">location_on</span>
                            <div>
                                <h5 className="font-bold uppercase">Dirección</h5>
                                <p className="text-white/60">Av. Mitre 406, Quilmes Centro</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <span className="material-symbols-outlined text-primary">schedule</span>
                            <div>
                                <h5 className="font-bold uppercase">Horario</h5>
                                <p className="text-white/60">Lun - Vie: 10:00 - 19:00<br />Sáb: 11:00 - 18:00 · Dom: Cerrado</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <span className="material-symbols-outlined text-primary">call</span>
                            <div>
                                <h5 className="font-bold uppercase">Teléfono</h5>
                                <p className="text-white/60">+54 11 1234-5678</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-[400px] rounded-2xl overflow-hidden grayscale contrast-125 border border-white/10 group">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5-4jorERG6NlmLenBmwBGgsOHoYd3ckIilwfjkSDCsrn3rw3zy4xYY9UZUwjHrewc4NdR6lqdgiR9YWzBYOUK9Ix4zr2A90PRXAlot2WLHnog_7L0H0eIEgo0M6dJad2FGsdFzXcAYZAf0FTJvcFvTxUFwqysYUcw6LI4aptrJfEbC54uJGYLiXJ-wgBjEpTlJutREl1HmEBOeCBp2XmWfYayLgLEnwTcG51QxvnSeRz5ICXLDUFWpSZ_JuDBfVdw_5E9USDi9ME"
                        alt="Interior of a modern urban barbershop" />
                </div>
            </div>
        </section>
    )
}
