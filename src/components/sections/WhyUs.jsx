import { WHY } from '../../data/site'
import Reveal, { Item } from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'

/* ===== SECTION 3: MENGAPA KAMI (Tentang Kami) ===== */
export default function WhyUs() {
  return (
    <>
      <section id="tentang" className="bg-white py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand">Tentang Kami</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Service Dinamo Bandung 308</h2>
          </div>
          <p className="leading-relaxed text-muted">
            Kami melayani pemeriksaan dan perbaikan dinamo kendaraan. Anda dapat datang langsung ke bengkel di Cinunuk atau menghubungi kami untuk menanyakan layanan panggilan. Sampaikan keluhan dan jenis kendaraan Anda agar kami dapat membantu memberikan informasi layanan.
          </p>
        </div>
      </section>
      <section id="keunggulan" className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading label="Mengapa Memilih Kami?" title="Layanan yang dekat dan mudah dihubungi" />
          <Reveal stagger={0.08} className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w) => (
              <Item key={w.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-brand"><Icon name={w.icon} size={20} /></span>
                <div>
                  <h3 className="font-display font-semibold text-navy">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.text}</p>
                </div>
              </Item>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
