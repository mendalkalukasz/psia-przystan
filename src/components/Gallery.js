import Image from 'next/image'
export default function Gallery(){
  const thumbs = ['/images/gallery1.jpg','/images/gallery2.jpg','/images/gallery3.jpg','/images/gallery4.jpg','/images/gallery5.jpg','/images/gallery6.jpg']
  return (
    <section className="py-8">
      <h3 className="text-2xl font-heading text-brown mb-4">Zobacz naszą galerię</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {thumbs.map((t,i)=> (
          <div key={i} className="rounded-md overflow-hidden shadow-sm">
            <Image src={t} alt={`thumb-${i}`} width={600} height={400} style={{width:'100%', height:'auto'}} />
          </div>
        ))}
      </div>
    </section>
  )
}