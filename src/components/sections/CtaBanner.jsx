import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/Button'

/* ===== SECTION 4: HEADLINE / CTA BANNER ===== */
export default function CtaBanner() {
  return (
    <section className="bg-navy py-20 text-white">
      <Reveal variant="left" className="mx-auto max-w-4xl px-5 text-center">
        <p className="font-display text-xl font-medium leading-relaxed sm:text-2xl">
          Ada kendala pada dinamo kendaraan? Hubungi kami untuk konsultasi dan informasi service.
        </p>
        <WhatsAppButton variant="light" className="mt-9">Konsultasi via WhatsApp</WhatsAppButton>
      </Reveal>
    </section>
  )
}
