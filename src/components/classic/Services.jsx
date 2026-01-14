import React, { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Services() {
    const [services, setServices] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchServices() {
            try {
                const { data, error } = await supabase
                    .from('services')
                    .select('*')
                    .eq('variant', 'classic')

                if (error) {
                    console.error('Error fetching services:', error)
                } else {
                    setServices(data || [])
                }
            } catch (err) {
                console.error('Unexpected error:', err)
            } finally {
                setLoading(false)
            }
        }
        fetchServices()
    }, [])

    // Static fallback if DB is empty or not connected
    const displayServices = services.length > 0 ? services : [
        { id: 1, title: 'Corte de La Casa', description: 'El corte tradicional, de toda la vida.', price: '12.000$', image_url: '/assets/pictures/corte1.jpg' },
        { id: 2, title: 'Corte y Barba', description: 'Corte de pelo y además, reacondicionamiento de barba.', price: '14.000$', image_url: '/assets/pictures/corte2.jpg' },
        { id: 3, title: 'Alisado', description: 'Tratamiento para pelo liso', price: '25.000$', image_url: '/assets/pictures/corte3.jpg' }
    ]

    return (
        <section className="max-w-[1200px] w-full px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {displayServices.map((service) => (
                    <div key={service.id} className="group relative overflow-hidden rounded-xl bg-charcoal p-1">
                        <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url('${service.image_url}')` }}>
                            </div>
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
