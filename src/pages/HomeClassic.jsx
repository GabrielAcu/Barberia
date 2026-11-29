import React, { useState } from 'react'
import Header from '../components/classic/Header'
import Hero from '../components/classic/Hero'
import Introduction from '../components/classic/Introduction'
import Services from '../components/classic/Services'
import CTA from '../components/classic/CTA'
import Footer from '../components/classic/Footer'
import BookingModal from '../components/BookingModal'

export default function HomeClassic() {
    const [bookingOpen, setBookingOpen] = useState(false)

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-white">
            <Header onBookClick={() => setBookingOpen(true)} />
            <main className="flex flex-col items-center w-full">
                <Hero />
                <Introduction />
                <Services />
                <CTA onBookClick={() => setBookingOpen(true)} />
                <Footer />
            </main>
            <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                variant="classic"
            />
        </div>
    )
}
