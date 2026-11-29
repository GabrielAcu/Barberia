import React, { useRef } from 'react'

export default function Lookbook() {
    const scrollRef = useRef(null)

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef
            const scrollAmount = 400
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
            }
        }
    }

    return (
        <section id="estilos" className="py-24 bg-background-dark">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <span className="text-primary font-bold uppercase tracking-widest mb-2 block">Inspiración</span>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">The Lookbook</h2>
                    </div>
                    <div className="hidden md:flex gap-2">
                        <button type="button" aria-label="Anterior" onClick={() => scroll('left')} className="p-3 border border-white/10 rounded-full hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <button type="button" aria-label="Siguiente" onClick={() => scroll('right')} className="p-3 border border-white/10 rounded-full hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>
                {/* Masonry Horizontal Scroll Container */}
                <div ref={scrollRef} className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar snap-x">
                    {/* Card 1 */}
                    <div className="min-w-[320px] md:min-w-[400px] snap-start group relative rounded-xl overflow-hidden aspect-[3/4]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCGg_nEWBUBLR_Y_MwLp6zmHt_6df2orBmdAP3qFKC2SG9TkMuV_z1tPP9kbRCeZBTb8q3NXZHb0ewp6esLof9oGlBfFDee3wXgNdJfXDJQhUKTqIkCggzlwNteaQjkHzXMeGtWfmeDj1zoRI5QTokUK-qzplcg-e5sfSMqkxFfR67z1WCwWO5bErgqz8MmkXabPgSEzNWJ6OgXfjnnNxzHmm9Ttdrv6i-FJ4WYloRNFzsKHOejpRCtJfyG9Msiov5hdBGIH3--M1A")' }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-2xl font-black uppercase">Skin Fade</h3>
                            <p className="text-primary font-bold">Tendencia Actual</p>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="min-w-[320px] md:min-w-[400px] snap-start group relative rounded-xl overflow-hidden aspect-[3/4]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDXMmZW9YI92Q-zdU-eWi-AlqgQUFc7tgPHSsXp_HsIWOSZZCQHVhGMIqK8MDQykPAMy2ZyPuKamthAQHtc8zPgvjKjhEJrHThTikC_aggvklKiR62WY-tBD45KE3i4Vwqjv0-GHbHnpCnyC8ji8aYKGAscq0JtJG-Qpyz6Y7v-PJqd_b0_YyZbiOCt8ImyOIng_zhMKNKavSDKW791Ctej-OBZiP1PPnJStVwzpEqaHAKzqY0D5ot6ngGotFawTsVSzEolEB9kWL8")' }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-2xl font-black uppercase">Beard Design</h3>
                            <p className="text-primary font-bold">Estilo Definido</p>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="min-w-[320px] md:min-w-[400px] snap-start group relative rounded-xl overflow-hidden aspect-[3/4]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_Ud84sv1YrI-3d9h7che9k0mTSUV2AUFVP5jh1QPvmhcqiNem6CIgSX0fTGsRdJs8rNhjUa81DtsAVxARIXXU-geq7ioChjnbcabdyeO4ynmxwfLJ9DsRo3eTiH8w70u6aliDqNNofZ9b899g-gvoRopUsqqomnlI7gSxZWGYMlipNfJzckHHtPmb-s8GJIl0AUcJOcVwb55mM_R6NmzlTIAj7wGjd9hgt6luGEKz4UsicpE2GloZGdfpNjDaukHsAMMAbOJQRjg")' }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-2xl font-black uppercase">Urban Pompadour</h3>
                            <p className="text-primary font-bold">Textura Superior</p>
                        </div>
                    </div>
                    {/* Card 4 */}
                    <div className="min-w-[320px] md:min-w-[400px] snap-start group relative rounded-xl overflow-hidden aspect-[3/4]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCZuXJ_nZkPaOSSfEtwww1lCFB5wIiBLP3ejOemOnkvKLlURxasXF6fPbco3TOBRusC_f58jAlfFfWnHhEq44D8WTFod7ih3z1gw6uFAXxrtKaJC6pfgL1n8-nKDTXLgErV8WiFRR7__5Kai8hJoQGp3lzYcndRFP5pk3SKjAO-dvgHyPt7qCuUkjqusPXTn3Mp7ldd1WPCdGW_c4nHZ_FqypiiABiUkcoPcmtLN-k-k7CvzFphSEILYoOoNAY8uO-KD5UkKFcr_8M")' }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-2xl font-black uppercase">Modern Crew</h3>
                            <p className="text-primary font-bold">Look Diario</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
