import React, { useState } from 'react'

const SERVICES_BY_VARIANT = {
    classic: ['Corte de La Casa — $12.000', 'Corte y Barba — $14.000', 'Alisado — $25.000'],
    urban: ['Corte Urban — $12.000', 'Corte y Barba — $14.000', 'Perfilado de Barba — $13.000', 'Color Urban — $25.000+'],
}

export default function BookingModal({ isOpen, onClose, variant = 'classic' }) {
    const services = SERVICES_BY_VARIANT[variant] || SERVICES_BY_VARIANT.classic
    const [name, setName] = useState('')
    const [service, setService] = useState(services[0])
    const [date, setDate] = useState('')
    const [submitted, setSubmitted] = useState(false)

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    const handleClose = () => {
        setSubmitted(false)
        setName('')
        setDate('')
        onClose()
    }

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm px-4"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
        >
            <div
                className="w-full max-w-md rounded-xl border border-white/10 bg-charcoal p-6 md:p-8 text-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 id="booking-modal-title" className="text-2xl font-bold uppercase tracking-tight">
                        Reservar Turno
                    </h3>
                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Cerrar"
                        className="size-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
                    >
                        <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                </div>

                {submitted ? (
                    <div className="text-center py-6 space-y-4">
                        <span className="material-symbols-outlined text-5xl text-primary block">check_circle</span>
                        <h4 className="text-xl font-bold">¡Solicitud registrada!</h4>
                        <p className="text-sm text-gray-300">
                            Gracias{name ? `, ${name}` : ''}. Recibimos tu solicitud para{' '}
                            <span className="text-white font-semibold">{service}</span>
                            {date ? ` el ${date}` : ''}.
                        </p>
                        <p className="text-xs text-gray-500">
                            (Vista de demostración — sin envío a servidor)
                        </p>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="mt-2 w-full rounded-lg bg-primary py-3 text-sm font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
                        >
                            Entendido
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                                Nombre
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Tu nombre"
                                className="w-full rounded-lg border border-white/10 bg-background-dark px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                                Servicio
                            </label>
                            <select
                                value={service}
                                onChange={(e) => setService(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-background-dark px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                            >
                                {services.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                                Fecha preferida
                            </label>
                            <input
                                type="date"
                                required
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-background-dark px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-primary py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-red-700 transition-colors shadow-lg shadow-primary/20"
                        >
                            Confirmar Reserva
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}
