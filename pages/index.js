import Head from 'next/head'
import Image from 'next/image'
import Header from '../src/components/Header'
import Hero from '../src/components/Hero'
import About from '../src/components/About'
import Services from '../src/components/Services'
import Gallery from '../src/components/Gallery'
import Reservation from '../src/components/Reservation'
import Footer from '../src/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <Head>
        <title>Psia Przystań — Przedszkole i Hotel dla Psów</title>
        <meta name="description" content="Hotel i przedszkole dla psów — opieka, zabawa, bezpieczeństwo." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Poppins:wght@600;800&display=swap" rel="stylesheet" />
      </Head>
      <Header />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />
        <About />
        <Services />
        <Reservation />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}