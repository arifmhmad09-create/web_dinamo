const imageAsset = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`

export const SITE = {
  name: 'Service Dinamo Bandung 308',
  phone: '+62 895-3746-30011',
  wa: '62895374630011',
  address: 'Jl. Ibu Kartini, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624.',
  area: 'Silakan hubungi kami melalui WhatsApp untuk memastikan ketersediaan layanan panggilan di lokasi Anda.',
  hours: 'Informasi jam operasional dapat dikonfirmasi melalui WhatsApp.',
  gmaps: 'https://www.google.com/maps/place/Bengkel+dinamo+Yanto+308/@-6.9356861,107.7274533,700m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e68c3f9516b407b:0x495734ea070045c5!8m2!3d-6.9356861!4d107.7274533!16s%2Fg%2F11flbrkxc8?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  mapEmbed: 'https://www.google.com/maps?q=Bengkel+dinamo+Yanto+308&ll=-6.9356861%2C107.7274533&z=17&output=embed',
}

export const LOGO_IMAGE = imageAsset('logo-pejuang-rupiah.png')

export const WHATSAPP_MESSAGE = 'Halo Service Dinamo Bandung 308, saya ingin bertanya mengenai service dinamo kendaraan. Apakah bisa konsultasi?'

export const NAV = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Kontak', href: '#kontak' },
  { label: 'Lokasi', href: '#lokasi' },
]

export const SERVICES = [
  {
    id: 'alternator',
    icon: 'BatteryCharging',
    title: 'Dinamo Ampere (Alternator)',
    short: 'Melayani pemeriksaan dan perbaikan dinamo ampere atau alternator.',
    about: ['Melayani pemeriksaan dan perbaikan dinamo ampere atau alternator yang berfungsi mengisi daya aki ketika mesin kendaraan hidup.'],
  },
  {
    id: 'starter',
    icon: 'Zap',
    title: 'Dinamo Starter',
    short: 'Melayani pemeriksaan dan perbaikan dinamo starter yang mengalami gangguan.',
    about: ['Melayani pemeriksaan dan perbaikan dinamo starter yang mengalami gangguan sehingga kendaraan sulit atau tidak dapat dinyalakan.'],
  },
  {
    id: 'electrical',
    icon: 'Cable',
    title: 'Pemeriksaan dan Perbaikan Kelistrikan Dinamo',
    short: 'Pemeriksaan kondisi komponen dinamo dan sistem kelistrikan kendaraan.',
    about: ['Membantu memeriksa kondisi komponen dinamo dan sistem kelistrikan kendaraan untuk mengetahui penyebab terjadinya gangguan.'],
  },
  {
    id: 'components',
    icon: 'Wrench',
    title: 'Pembersihan dan Penggantian Komponen',
    short: 'Pembersihan dinamo dan penggantian komponen sesuai hasil pemeriksaan.',
    about: ['Melakukan pembersihan bagian dinamo serta penggantian komponen yang mengalami kerusakan sesuai hasil pemeriksaan.'],
  },
  {
    id: 'callout',
    icon: 'MapPin',
    title: 'Service Dinamo Panggilan',
    short: 'Layanan panggilan tersedia selama lokasi masih dalam jangkauan layanan.',
    about: ['Tidak sempat datang ke bengkel? Kami menyediakan layanan panggilan untuk membantu pelanggan yang membutuhkan perbaikan dinamo langsung di lokasi, selama masih dalam jangkauan layanan.'],
  },
]

export const HERO_PERKS = [
  { icon: 'MapPin', title: 'Layanan Panggilan', text: 'Konfirmasi jangkauan via WhatsApp' },
  { icon: 'MapPinned', title: 'Lokasi Bengkel', text: 'Cinunuk, Kabupaten Bandung' },
  { icon: 'Wrench', title: 'Fokus Dinamo', text: 'Pemeriksaan dan perbaikan' },
  { icon: 'MessageCircle', title: 'Konsultasi', text: 'Hubungi kami melalui WhatsApp' },
]

export const WHY = [
  { icon: 'MapPin', title: 'Melayani Panggilan', text: 'Memudahkan pelanggan tanpa harus selalu membawa kendaraan ke bengkel.' },
  { icon: 'MessageCircle', title: 'Pelayanan Ramah', text: 'Mengutamakan komunikasi yang baik dan nyaman dengan pelanggan.' },
  { icon: 'Search', title: 'Pemeriksaan Kerusakan', text: 'Memeriksa kondisi dinamo sebelum menentukan tindakan perbaikan.' },
  { icon: 'Wrench', title: 'Pengerjaan Teliti', text: 'Mengutamakan ketelitian dalam proses perbaikan dan pemeriksaan kembali.' },
  { icon: 'Phone', title: 'Mudah Dihubungi', text: 'Pelanggan dapat menghubungi kami melalui WhatsApp untuk konsultasi dan informasi layanan.' },
]

export const FAQ = [
  { q: 'Apakah melayani service dinamo panggilan?', a: 'Layanan panggilan tersedia sesuai jangkauan. Hubungi kami melalui WhatsApp dan sampaikan lokasi Anda untuk memastikan ketersediaannya.' },
  { q: 'Apakah pelanggan bisa datang langsung ke bengkel?', a: 'Bisa. Lokasi bengkel berada di Jl. Ibu Kartini, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624.' },
  { q: 'Wilayah mana saja yang dilayani?', a: 'Hubungi kami melalui WhatsApp dan sampaikan lokasi Anda untuk memastikan ketersediaan layanan panggilan.' },
  { q: 'Bagaimana cara konsultasi?', a: 'Hubungi kami melalui WhatsApp, lalu ceritakan jenis kendaraan dan kendala yang dialami.' },
  { q: 'Bagaimana cara menemukan lokasi bengkel?', a: 'Tekan tombol Google Maps di halaman ini untuk membuka lokasi dan melihat rute menuju bengkel.' },
]

export const SOP = [
  { title: 'Hubungi Kami', text: 'Ceritakan masalah atau keluhan kendaraan melalui WhatsApp.' },
  { title: 'Konsultasi dan Informasi Lokasi', text: 'Sampaikan jenis kendaraan, kendala yang dialami, dan lokasi jika membutuhkan layanan panggilan.' },
  { title: 'Pemeriksaan Kendaraan', text: 'Dilakukan pemeriksaan untuk mengetahui penyebab kerusakan pada dinamo.' },
  { title: 'Proses Perbaikan', text: 'Perbaikan dilakukan sesuai kondisi dan kebutuhan kendaraan setelah mendapatkan persetujuan pelanggan.' },
  { title: 'Pengecekan Hasil Service', text: 'Kendaraan diperiksa kembali untuk memastikan fungsi komponen yang diperbaiki.' },
]

export const PORTFOLIO = [
  { src: imageAsset('galeri-bengkel.jpeg'), alt: 'Tampak bengkel dengan mobil di area kerja', title: 'Bengkel' },
  { src: imageAsset('galeri-kendaraan-01.jpeg'), alt: 'Ruang mesin mobil dengan kap terbuka', title: 'Kap Mesin Terbuka' },
  { src: imageAsset('galeri-kendaraan-02.jpeg'), alt: 'Mobil berada di bengkel dengan kap mesin terbuka', title: 'Pemeriksaan Mobil' },
  { src: imageAsset('galeri-ruang-mesin.jpeg'), alt: 'Detail ruang mesin mobil', title: 'Ruang Mesin' },
  { src: imageAsset('galeri-pemeriksaan.jpeg'), alt: 'Pemeriksaan komponen di ruang mesin mobil', title: 'Pemeriksaan Komponen' },
  { src: imageAsset('galeri-kendaraan-03.jpeg'), alt: 'Mobil dengan kap terbuka di area bengkel', title: 'Mobil di Bengkel' },
  { src: imageAsset('galeri-kendaraan-04.jpeg'), alt: 'Kendaraan bak terbuka di area bengkel', title: 'Kendaraan Niaga' },
]

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=85'
