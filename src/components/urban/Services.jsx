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
                    .eq('variant', 'urban')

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

    const getIcon = (category) => {
        switch (category) {
            case 'hair': return 'content_cut'
            case 'combo': return 'face'
            case 'beard': return 'brush'
            case 'color': return 'colors'
            default: return 'content_cut'
        }
    }

    const displayServices = services.length > 0 ? services : [
        { id: 1, title: 'Corte Urban', description: 'Asesoría de imagen y corte personalizado con lavado premium.', price: '$12.000', category: 'hair' },
        { id: 2, title: 'Corte y Barba', description: 'Navaja libre con toalla caliente y aceites esenciales.', price: '$14.000', category: 'combo' },
        { id: 3, title: 'Perfilado de Barba', description: 'Diseño y recorte con terminación a navaja y bálsamo.', price: '$13.000', category: 'beard' },
        { id: 4, title: 'Color Urban', description: 'Platinados, grises y técnicas de color de tendencia.', price: '$25.000+', category: 'color' }
    ]

    return (
        <section className="py-24 bg-background-light dark:bg-[#0a0606] border-y border-white/5">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Servicios Premium</h2>
                    <p className="text-white/60 max-w-xl mx-auto">Experiencias diseñadas para el hombre moderno que no sacrifica el estilo por la rapidez.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayServices.map((service) => (
                        <div key={service.id} className="p-8 bg-background-dark rounded-xl border border-white/5 hover:border-primary transition-colors group">
                            <span className="material-symbols-outlined text-4xl text-primary mb-4 group-hover:scale-110 transition-transform block">{getIcon(service.category)}</span>
                            <h4 className="text-xl font-bold uppercase mb-2">{service.title}</h4>
                            <p className="text-sm text-white/50 mb-6">{service.description}</p>
                            <span className="text-2xl font-black">{service.price}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
