import Image from 'next/image'
export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center py-8">
      <div>
        <h2 className="text-4xl md:text-5xl font-heading text-brown">Hotel i Przedszkole dla Psów</h2>
        <p className="mt-4 text-lg text-brown/80">Gdzie merdające ogony spotykają troskę i domową atmosferę.</p>
        <div className="mt-6">
          <button className="bg-brown text-cream px-5 py-3 rounded-md font-semibold">Zarezerwuj pobyt</button>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden shadow-md">
        <Image src="/images/hero.jpg" alt="hero" width={900} height={600} style={{objectFit:'cover', width:'100%'}} />
      </div>
    </section>
  )
}