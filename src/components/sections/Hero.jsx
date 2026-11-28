import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { HERO_IMAGE, HERO_PERKS, SITE } from '../../data/site'
import { stagger, fadeUp } from '../../lib/motion'
import WhatsAppButton from '../ui/Button'
import Icon from '../ui/Icon'
import SafeImage from '../ui/SafeImage'

export default function Hero() {
  return (
    <section id="beranda" className="relative isolate overflow-hidden bg-dnavy pt-28 text-white sm:pt-32">
      <motion.div initial={{ scale: 1.08, opacity: 0 }} animate={{ scale: 1, opacity: 0.32 }} transition={{ duration: 1.4, ease: 'easeOut' }} className="absolute inset-0 -z-10">
        <SafeImage src={HERO_IMAGE} alt="Ilustrasi bengkel dan perbaikan otomotif" loading="eager" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dnavy via-dnavy/90 to-dnavy/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dnavy/90 via-transparent to-dnavy/15" />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-8 sm:pb-24 sm:pt-12">
        <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur">
            <MapPin size={15} className="text-amber-400" /> Cinunuk, Kabupaten Bandung
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Service Dinamo Mobil Panggilan <span className="text-amber-400">Bandung</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-lg font-medium text-white sm:text-xl">
            Solusi Service Dinamo Mobil, Siap Melayani Panggilan ke Lokasi Anda!
          </motion.p>
          <motion.p variants={fadeUp} className="mt-3 max-w-2xl leading-relaxed text-slate-300">
            Mengalami masalah pada dinamo kendaraan? Mobil sulit distarter, aki tidak mengisi, atau kendaraan tiba-tiba mogok? Jangan khawatir!
          </motion.p>
          <motion.p variants={fadeUp} className="mt-3 max-w-2xl leading-relaxed text-slate-300">
            Service Dinamo Bandung 308 siap membantu pemeriksaan dan perbaikan dinamo kendaraan Anda. Kami melayani pelanggan yang membutuhkan service dinamo dengan praktis, baik melalui layanan panggilan maupun datang langsung ke lokasi bengkel.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <WhatsAppButton>Hubungi via WhatsApp</WhatsAppButton>
            <a href={SITE.gmaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10">Lihat Lokasi Bengkel</a>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-5 text-sm text-slate-400">Hubungi kami sekarang untuk konsultasi dan informasi service.</motion.p>
        </motion.div>

        <motion.ul variants={stagger(0.1, 0.5)} initial="hidden" animate="show" className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PERKS.map((p) => (
            <motion.li key={p.title} variants={fadeUp} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300"><Icon name={p.icon} size={20} /></span>
              <div><p className="text-sm font-semibold">{p.title}</p><p className="text-xs text-slate-400">{p.text}</p></div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
