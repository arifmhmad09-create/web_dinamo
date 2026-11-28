import { MapPin } from 'lucide-react'
import { SITE } from '../../data/site'
import Reveal from '../ui/Reveal'

export default function Coverage() {
  return (
    <section id="lokasi" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand">Lokasi Bengkel & Area Layanan</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Temukan bengkel kami di Cinunuk</h2>
          <p className="mt-5 leading-relaxed text-muted">{SITE.address}</p>
          <p className="mt-4 leading-relaxed text-muted">{SITE.area}</p>
          <a href={SITE.gmaps} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800">
            <MapPin size={18} /> Lihat Rute di Google Maps
          </a>
        </Reveal>
        <Reveal variant="right">
          <iframe title="Peta lokasi bengkel Service Dinamo Bandung 308 di Cinunuk" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
            className="h-72 w-full rounded-3xl border border-slate-200 sm:h-[380px]" />
        </Reveal>
      </div>
    </section>
  )
}
