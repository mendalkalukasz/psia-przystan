import Image from 'next/image'
export default function Header(){
  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <Image src="/images/przystan.png" alt="logo" width={90} height={90} />
        <div>
          <h1 className="text-2xl font-heading">Psia Przystań</h1>
          <p className="text-sm">Przedszkole i hotel dla psów</p>
        </div>
      </div>
      <nav className="hidden md:flex gap-6 items-center text-brown">
        <a href="#" className="hover:underline">O Nas</a>
        <a href="#" className="hover:underline">Oferta</a>
        <a href="#" className="hover:underline">Rezerwacja</a>
        <a href="#" className="hover:underline">Kontakt</a>
      </nav>
    </header>
  )
}