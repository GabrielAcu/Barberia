import React from 'react'
import Header from '../components/classic/Header'
import Hero from '../components/classic/Hero'
import Introduction from '../components/classic/Introduction'
import Services from '../components/classic/Services'
import CTA from '../components/classic/CTA'
import Footer from '../components/classic/Footer'

export default function HomeClassic() {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-white">
            <Header />
            <main className="flex flex-col items-center w-full">
                <Hero />
                <Introduction />
                <Services />
                <CTA />
                <Footer />
            </main>
        </div>
    )
}
