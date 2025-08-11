export default function Footer(){
  return (
    <footer className="mt-12 bg-brown text-cream py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="font-heading text-lg">Psia Przystań</p>
        <p className="text-sm mt-2">Ul. Wilczyńskiego 1A, Olsztyn</p>
        <p className="text-xs mt-2">© {new Date().getFullYear()} Psia Przystań — Wszystkie prawa zastrzeżone</p>
      </div>
    </footer>
  )
}