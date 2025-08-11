export default function Services(){
  return (
    <section className="py-8">
      <h3 className="text-2xl font-heading text-brown">Co możemy zaoferować?</h3>
      <div className="grid md:grid-cols-2 gap-6 mt-4">
        <div className="p-4 bg-cream rounded-xl shadow-sm border">
          <h4 className="font-heading">Opieka dzienna</h4>
          <ul className="mt-2 text-brown/80">
            <li>- Spacery i opieka</li>
            <li>- Zajęcia socjalizacyjne</li>
            <li>- Pakiety 5/10/20 wizyt</li>
          </ul>
        </div>
        <div className="p-4 bg-cream rounded-xl shadow-sm border">
          <h4 className="font-heading">Hotel dla psów</h4>
          <ul className="mt-2 text-brown/80">
            <li>- Komfortowe boksy</li>
            <li>- Indywidualne spacery</li>
            <li>- Opieka 24/7</li>
          </ul>
        </div>
      </div>
    </section>
  )
}