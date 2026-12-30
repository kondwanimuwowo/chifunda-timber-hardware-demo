import { business, hero, stats, timber } from "../data/business"
import { kwacha, whatsappLink } from "../lib/links"
import { Icon } from "./Icon"
import { container, pillOrange, pillWhatsapp, pillWhite } from "./ui"

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-ink text-white shadow-lg">
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <a href="#top" className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="size-8" />
          <span className="leading-none">
            <span className="font-display block text-lg font-extrabold tracking-tight">CHIFUNDA</span>
            <span className="block text-[11px] font-medium text-timber-light">Timber and Hardware</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-on-ink lg:flex">
          <a href="#order" className="hover:text-white">Prices</a>
          <a href="#roofing" className="hover:text-white">Roofing sheets</a>
          <a href="#hardware" className="hover:text-white">Doors and steel</a>
          <a href="#yard" className="hover:text-white">The yard</a>
          <a href="#visit" className="hover:text-white">Visit us</a>
        </nav>
        <div className="flex items-center gap-6">
          <a href={`tel:${business.phones[0].tel}`} className="hidden items-center gap-2 text-sm font-semibold md:flex">
            <Icon name="phone" className="size-4 text-timber" />
            {business.phones[0].label}
          </a>
          <a href={whatsappLink("Hello Chifunda Timber, I would like to ask about ")} className={`${pillWhatsapp} px-4 py-2`}>
            <Icon name="whatsapp" className="size-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="bg-ink text-white">
      <div className="grid lg:min-h-[min(calc(100svh-8.5rem),52rem)] lg:grid-cols-[1.1fr_1fr]">
        <div className="flex items-center px-6 py-20 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-16">
          <div className="rise max-w-xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-timber-light">
              <Icon name="pin" className="size-4" />
              Buseko Market, Matero, Lusaka
            </p>
            <h1 className="font-display mt-6 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
              <span className="block">Quality timber.</span>
              <span className="block text-timber">Fair prices.</span>
              <span className="block">Loaded and delivered.</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-on-ink">
              Sawn timber, roofing sheets, doors and steel for every stage of a build. Our prices are on this page, timber delivery in Lusaka is free, and we deliver across Zambia.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#order" className={pillOrange}>
                <span>Build Your Order</span>
                <Icon name="arrow" className="size-4" />
              </a>
              <a href={whatsappLink("Hello Chifunda Timber, I would like a quotation for ")} className={pillWhite}>
                <Icon name="whatsapp" className="size-4 text-whatsapp" />
                <span>Get A Quotation</span>
              </a>
            </div>
          </div>
        </div>
        <div className="relative min-h-[22rem] sm:min-h-[30rem]">
          <img src={hero.src} alt={hero.alt} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[50%_35%]" />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white px-5 py-4 text-ink shadow-2xl">
            <p className="text-xs font-semibold text-muted">From our yard to your site</p>
            <p className="font-display mt-1 text-lg font-extrabold">Delivered countrywide</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PriceStrip() {
  return (
    <a href="#order" className="block bg-timber text-ink" aria-label="Timber prices per piece, go to the order builder">
      <div className="no-scrollbar flex h-[4.5rem] items-center gap-10 overflow-x-auto px-6 lg:justify-center">
        <span className="shrink-0 text-xs font-bold uppercase tracking-wider">Per piece</span>
        {timber.map(t => (
          <span key={t.id} className="flex shrink-0 items-baseline gap-2">
            <span className="text-sm font-medium">{t.width} x {t.depth}</span>
            <span className="font-display text-xl font-black">{kwacha(t.price)}</span>
          </span>
        ))}
      </div>
    </a>
  )
}

export function Stats() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <dl className={`${container} grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4`}>
        {stats.map(s => (
          <div key={s.label}>
            <dt className="font-display text-5xl font-black tracking-tight text-ink">{s.value}</dt>
            <dd className="mt-2 text-sm text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
