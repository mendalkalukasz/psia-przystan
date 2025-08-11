import Image from 'next/image'
export default function About(){
  return (
    <section className="py-8">
      <div className="bg-sand p-6 rounded-xl flex flex-col md:flex-row gap-6 items-center">
        <div className="md:w-2/3 text-brown">
          <h3 className="text-2xl font-heading">O Nas</h3>
          <p className="mt-3">W Psiej Przystani traktujemy każdy pies jak członka rodziny. Zapewniamy indywidualną troskę, opiekę i zabawę dostosowaną do charakteru pupila.</p>
        </div>
        <div className="md:w-1/3">
          <Image src="/images/gallery1.jpg" alt="team" width={400} height={300} className="rounded-md" />
        </div>
      </div>
    </section>
  )
}