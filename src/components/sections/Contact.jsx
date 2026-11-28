import { SITE } from '../../data/site'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/Button'

export default function Contact() {
  return (
    <section id="kontak" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand">Hubungi Kami</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Konsultasikan kendala kendaraan Anda</h2>
          <p className="mt-4 leading-relaxed text-muted">Hubungi Service Dinamo Bandung 308 untuk konsultasi, informasi layanan, atau menanyakan ketersediaan service panggilan.</p>
          <WhatsAppButton className="mt-8 !px-9 !py-4 text-base">Chat WhatsApp · {SITE.phone}</WhatsAppButton>
        </Reveal>
        <Reveal className="space-y-5 rounded-3xl border border-slate-200 bg-page p-6 sm:p-8">
          <h3 className="font-display text-xl font-semibold text-navy">Informasi bengkel</h3>
          <div className="flex items-start gap-3 text-sm leading-relaxed text-muted">
            <MapPin size={19} className="mt-0.5 shrink-0 text-brand" />
            <span>{SITE.address}</span>
          </div>
          <a href={`https://wa.me/${SITE.wa}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-medium text-ink hover:text-brand">
            <Phone size={19} className="text-brand" /> {SITE.phone}
          </a>
          <p className="flex items-start gap-3 text-sm leading-relaxed text-muted">
            <MessageCircle size={19} className="mt-0.5 shrink-0 text-brand" /> {SITE.hours}
          </p>
          <a href={SITE.gmaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand">
            <MapPin size={17} /> Buka Google Maps
          </a>
        </Reveal>
      </div>
    </section>
  )
}
