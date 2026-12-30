import { business, deliveryPhotos, roofs, yard } from "../data/business"
import { mapLink, whatsappLink } from "../lib/links"
import { Icon } from "./Icon"
import { SectionHeading, container, pillOrange, pillWhatsapp, pillWhite } from "./ui"

export function Yard() {
  return (
    <section id="yard" className="scroll-mt-16 bg-sand py-24 lg:py-32">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading title="See the timber before you buy">
            Real photos from our Lusaka yard. Come and pick your pieces, or tell us what you need and we pick it for you.
          </SectionHeading>
          <a href="#visit" className={pillWhite}>
            <Icon name="pin" className="size-4 text-timber" />
            <span>Visit The Yard</span>
          </a>
        </div>
        <ul className="mt-16 columns-2 gap-4 sm:gap-6 lg:columns-4">
          {yard.map(p => (
            <li key={p.src} className="mb-4 break-inside-avoid sm:mb-6">
              <figure className="overflow-hidden rounded-3xl bg-white shadow-md">
                <img src={p.src} alt={p.alt} loading="lazy" className="w-full" />
                {p.caption && <figcaption className="px-4 py-3 text-sm font-medium">{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Delivery() {
  return (
    <section className="bg-timber text-ink">
      <div className={`${container} grid items-center gap-16 py-24 lg:grid-cols-[1fr_1.1fr] lg:py-32`}>
        <div>
          <Icon name="truck" className="size-10" />
          <h2 className="font-display mt-8 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
            <span className="block">Free in Lusaka.</span>
            <span className="block text-white">Countrywide on request.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            Timber orders are delivered free within Lusaka. For a build anywhere else in Zambia, tell us the town and we quote the transport with your order.
          </p>
          <a href={whatsappLink("Hello Chifunda Timber, I would like a delivery quote to ")} className={`${pillWhite} mt-10`}>
            <Icon name="whatsapp" className="size-4 text-whatsapp" />
            <span>Ask For A Delivery Quote</span>
          </a>
        </div>
        <div className="grid grid-cols-[1.3fr_1fr] items-end gap-4 sm:gap-6">
          {deliveryPhotos.map((p, i) => (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy"
              className={`w-full rounded-3xl object-cover shadow-2xl ${i === 0 ? "aspect-square" : "aspect-[3/4] mb-12"}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Roofs() {
  return (
    <section className="py-24 lg:py-32">
      <div className={container}>
        <SectionHeading title="Roofs going up">
          Houses from our Facebook page, roofed and ready for the next stage.
        </SectionHeading>
        <div className="mt-16 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <img src={roofs[0].src} alt={roofs[0].alt} loading="lazy" className="aspect-[4/3] size-full rounded-3xl object-cover shadow-lg" />
          <div className="grid gap-6">
            {roofs.slice(1).map(p => (
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[16/8] size-full rounded-3xl object-cover shadow-lg" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function OfficialNumbers() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className={container}>
        <div className="grid gap-10 rounded-3xl bg-ink p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <Icon name="shield" className="size-12 text-timber" />
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Only deal with our official numbers</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-on-ink">
              Other people have used our name online. Orders and payments for Chifunda Timber go through these two numbers only. If anyone else asks you to pay, call us first.
            </p>
          </div>
          <ul className="space-y-2">
            {business.phones.map(p => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="font-display text-2xl font-black text-timber-light hover:text-white">{p.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-16 bg-ink-soft py-24 text-white lg:py-32">
      <div className={container}>
        <SectionHeading title="Visit or call us" dark>
          Orders, enquiries and quotations by phone or WhatsApp.
        </SectionHeading>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {business.locations.map(l => (
            <div key={l.name} className="flex flex-col rounded-3xl bg-ink p-8 shadow-xl">
              <div className="flex items-center gap-3">
                <Icon name="pin" className="size-5 text-timber" />
                <h3 className="text-lg font-semibold">{l.name}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-on-ink">{l.lines.map(line => <span key={line} className="block">{line}</span>)}</p>
              <a href={mapLink(l.mapQuery)} target="_blank" rel="noreferrer" className={`${pillOrange} mt-auto self-start px-5 py-2.5`}>
                Get Directions
              </a>
            </div>
          ))}
          <div className="flex flex-col rounded-3xl bg-white p-8 text-ink shadow-xl">
            <div className="flex items-center gap-3">
              <Icon name="phone" className="size-5 text-timber" />
              <h3 className="text-lg font-semibold">Call or WhatsApp</h3>
            </div>
            <ul className="mt-4 space-y-2">
              {business.phones.map(p => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="font-display text-2xl font-black hover:text-timber-deep">{p.label}</a></li>
              ))}
            </ul>
            <a href={whatsappLink("Hello Chifunda Timber, ")} className={`${pillWhatsapp} mt-8 self-start`}>
              <Icon name="whatsapp" className="size-4" />
              <span>Chat On WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-sm text-on-ink">
      <div className={`${container} flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
        <p><span className="font-semibold text-white">{business.name}</span>. {business.tagline}</p>
        <p>© {new Date().getFullYear()} {business.shortName}</p>
      </div>
    </footer>
  )
}
