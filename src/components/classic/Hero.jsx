import React from 'react'

export default function Hero() {
    return (
        <section className="w-full max-w-[1440px] px-4 md:px-10 py-8">
            <div className="relative overflow-hidden rounded-xl border border-white/5 bg-charcoal">
                <div className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory">
                    {/* Slide 1 */}
                    <div className="flex-none w-full snap-start relative h-[70vh] md:h-[600px]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                            style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuD0rQ4lTEWgt_Qc-FsQzJFts5fOGPrCHyNsVwSmbdOEWIacEVdZNf1QRdc8RxnKckdF0WHvtuzXaZtBhi1FmHSy8aTIoe_xbYn-bd22cb7ce2gw850r_bobHYuegQaO-i2oT9C4Iv-S_QAiDkv95sPO-0ICd8MkGbcmzGuIrwqlLT04kRv6LvZ3Ps85_ke2Pl3ho6xROzdxpu50nnmSQ78oUvonO5OQ7pIiSB1bRghkugQ7iGvmj4GCfRW7tE-Yma_WVRwrtqy7F9g')" }}>
                        </div>
                        <div className="absolute bottom-12 left-12 max-w-lg">
                            <h3 className="font-serif text-4xl md:text-6xl text-white mb-2 italic">Los Mejores Cortes</h3>
                            <p className="text-gold-accent text-lg font-medium tracking-wide">Estilo urbano, moderno, profesional y accesible</p>
                        </div>
                    </div>
                    {/* Slide 2 */}
                    <div className="flex-none w-full snap-start relative h-[70vh] md:h-[600px]">
                        <div className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuD2_QOfrzYB4Yd-S9ZKx-79TYtolP2M68WZyZPUt3HK5zIBXFDDhRmXyPfftw826cmwx2vT6EU5BGUicG0JmCtqWPxoOvvWHYGarCLBCKiMpbJgsATl9RqjPLQY-ZuFOHl5pCkejomqesDqZGLA6kVOoCgNB2rwrXdhp5Kuar2_DzH8xy1XMuzUczRh_afCKmzIkAPHr1UV8yWU0BXJsB_i0lCOQBw87Zqv2EWk3B8bUq3kYg3Z6RSP-No7eCY2ZydahS6g3A6Zk68')" }}>
                        </div>
                        <div className="absolute bottom-12 left-12 max-w-lg">
                            <h3 className="font-serif text-4xl md:text-6xl text-white mb-2 italic">Master Beard Sculpt</h3>
                            <p className="text-gold-accent text-lg font-medium tracking-wide">Defined edges and premium conditioning treatments.</p>
                        </div>
                    </div>
                    {/* Slide 3 */}
                    <div className="flex-none w-full snap-start relative h-[70vh] md:h-[600px]">
                        <div className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCH8xn0dAFnGw8xVLcTMVi9M1wrDYaVg9QtRrJn32fH1Un2Q7ieFX8QSZbE-QH_xT1v9vH9L9VuxxgoChzAENHUi886F8G88NQgkSRvD0GyHIDMS6RqrVdWY32SDnxRsyoSEhxfpFA25YcYlAME_GujrEKa-qrpe2bG_cMNkPGUs4-slM2graawc8NExzXbNvNpN038rHmUf5IOnlmVlFAfb2z_bstWXhvxIb_Q2QDO5ZXrXJO4Os0BmpMx4mnvIm33aLh_Mc_9ZGk')" }}>
                        </div>
                        <div className="absolute bottom-12 left-12 max-w-lg">
                            <h3 className="font-serif text-4xl md:text-6xl text-white mb-2 italic">Classic Pompadour</h3>
                            <p className="text-gold-accent text-lg font-medium tracking-wide">Timeless elegance with a modern twist.</p>
                        </div>
                    </div>
                </div>
                {/* Controls */}
                <div className="absolute top-1/2 left-4 -translate-y-1/2">
                    <button className="size-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 flex items-center justify-center transition-all">
                        <span className="material-symbols-outlined text-white">chevron_left</span>
                    </button>
                </div>
                <div className="absolute top-1/2 right-4 -translate-y-1/2">
                    <button className="size-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 flex items-center justify-center transition-all">
                        <span className="material-symbols-outlined text-white">chevron_right</span>
                    </button>
                </div>
            </div>
        </section>
    )
}
