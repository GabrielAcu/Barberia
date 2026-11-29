import React, { useState } from 'react'
import Header from '../components/urban/Header'
import Hero from '../components/urban/Hero'
import Lookbook from '../components/urban/Lookbook'
import Services from '../components/urban/Services'
import Location from '../components/urban/Location'
import Footer from '../components/urban/Footer'
import BookingModal from '../components/BookingModal'

export default function HomeUrban() {
    const [bookingOpen, setBookingOpen] = useState(false)

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-white selection:bg-primary selection:text-white">
            <Header onBookClick={() => setBookingOpen(true)} />
            <main>
                <Hero />
                <Lookbook />
                <Services />
                <Location />
            </main>
            <Footer />
            <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                variant="urban"
            />
        </div>
    )
}
