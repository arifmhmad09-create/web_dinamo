import { LOGO_IMAGE, NAV, SITE } from '../../data/site'
import { waLink } from '../../lib/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-dnavy py-12 text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-9 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <a href="#beranda" className="inline-flex items-center gap-3 font-display text-lg font-semibold text-white">
            <img src={LOGO_IMAGE} alt="" className="h-12 w-12 shrink-0 rounded-full bg-white p-0.5 object-contain" />
            {SITE.name}
          </a>
          <p className="mt-3 max-w-md leading-relaxed text-slate-400">Melayani pemeriksaan dan perbaikan dinamo kendaraan di bengkel maupun melalui layanan panggilan.</p>
          <p className="mt-3 leading-relaxed text-slate-400">{SITE.address}</p>
        </div>
        <div>
          <h2 className="font-semibold text-white">Navigasi</h2>
          <ul className="mt-3 space-y-2">
            {NAV.map((item) => <li key={item.href}><a href={item.href} className="transition-colors hover:text-amber-400">{item.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-white">Hubungi Kami</h2>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-3 block transition-colors hover:text-amber-400">WhatsApp · {SITE.phone}</a>
          <a href={SITE.gmaps} target="_blank" rel="noopener noreferrer" className="mt-2 block transition-colors hover:text-amber-400">Google Maps</a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-xs text-slate-500">
        © {new Date().getFullYear()} {SITE.name}. Hak cipta dilindungi.
      </div>
    </footer>
  )
}
