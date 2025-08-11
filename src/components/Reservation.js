export default function Reservation(){
  return (
    <section className="py-8">
      <h3 className="text-2xl font-heading text-brown">Zarezerwuj wizytę pupila</h3>
      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <form className="p-4 border rounded-xl bg-sand">
          <label className="block mb-2 text-sm">Imię pupila</label>
          <input className="w-full p-2 rounded-md" placeholder="Imię" />
          <label className="block mt-3 mb-2 text-sm">Data przyjazdu</label>
          <input className="w-full p-2 rounded-md" placeholder="YYYY-MM-DD" />
          <label className="block mt-3 mb-2 text-sm">Uwagi</label>
          <textarea className="w-full p-2 rounded-md" rows="4" placeholder="Informacje dodatkowe" />
          <div className="mt-4">
            <button className="bg-brown text-cream px-4 py-2 rounded-md">Wyślij zapytanie</button>
          </div>
        </form>
        <div className="p-4 border rounded-xl bg-cream">
          <h4 className="font-heading">Kalendarz (atrapa)</h4>
          <div className="mt-3 h-64 bg-white rounded-md flex items-center justify-center text-brown/60">[Tutaj będzie kalendarz — atrapa]</div>
          <p className="mt-3 text-sm text-brown/80">To jest atrapa kalendarza i formularza rezerwacji. Bez logiki — tylko front.</p>
        </div>
      </div>
    </section>
  )
}