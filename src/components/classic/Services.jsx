import React, { useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'

const FALLBACK_SERVICES = [
    { id: 1, title: 'Corte de La Casa', description: 'El corte tradicional, de toda la vida.', price: '$12.000', image_url: '/assets/pictures/corte1.jpg' },
    { id: 2, title: 'Corte y Barba', description: 'Corte de pelo y reacondicionamiento de barba.', price: '$14.000', image_url: '/assets/pictures/corte2.jpg' },
    { id: 3, title: 'Alisado', description: 'Tratamiento profesional para pelo liso.', price: '$25.000', image_url: '/assets/pictures/corte3.jpg' },
]

export default function Services() {
    const [services, setServices] = useState(FALLBACK_SERVICES)

    useEffect(() => {
        if (!isSupabaseConfigured || !supabase) return

        async function fetchServices() {
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .eq('variant', 'classic')

            if (!error && data && data.length > 0) {
                setServices(data)
            }
        }
        fetchServices()
    }, [])

    return (
        <section id="servicios" className="max-w-[1200px] w-full px-6 py-12">
            <div className="text-center mb-10">
                <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-2 block">Menú</span>
                <h3 className="font-serif text-3xl md:text-4xl italic">Nuestros Servicios</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((service) => (
                    <div key={service.id} className="group relative overflow-hidden rounded-xl bg-charcoal p-1">
                        <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url('${service.image_url}')` }}
                            />
                        </div>
                        <div className="px-4 pb-6">
                            <h4 className="font-serif text-xl mb-1 italic">{service.title}</h4>
                            <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                            <span className="text-gold-accent font-bold text-lg">{service.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
