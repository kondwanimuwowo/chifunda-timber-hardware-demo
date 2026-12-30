import { business, products, reasons, timber, timberUses } from "../data/business"
import { kwacha, mapLink, whatsappLink } from "../lib/links"
import { Icon } from "./Icon"
import { TimberEnd, TimberStack } from "./TimberEnd"

const container = "mx-auto w-full max-w-6xl px-6 lg:px-8"
const pillPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-timber px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-timber-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-timber"
const pillLight = "inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink shadow-md transition-colors hover:bg-sand"

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm">
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight">
          <img src="/favicon.svg" alt="" className="size-8" />
          <span>{business.shortName}</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#prices" className="hover:text-ink">Timber prices</a>
          <a href="#products" className="hover:text-ink">Products</a>
          <a href="#visit" className="hover:text-ink">Visit us</a>
        </nav>
        <a href={whatsappLink("Hello Chifunda Timber, I would like to ask about ")} className={`${pillPrimary} px-4 py-2`}>
          <Icon name="whatsapp" className="size-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="bg-ink text-white">
      <div className={`${container} grid items-center gap-16 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28`}>
        <div className="rise">
          <p className="text-sm font-medium text-timber-light">Buseko Market, Matero, Lusaka</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Quality timber at fair prices, delivered across Lusaka.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-ink">
            Timber and general hardware for roofing, framing, fencing and every stage of a build. Prices are on this page, and timber delivery within Lusaka is free.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#prices" className={pillPrimary}>
              <span>See Timber Prices</span>
              <Icon name="arrow" className="size-4" />
            </a>
            <a href={whatsappLink("Hello Chifunda Timber, I would like a quotation for ")} className={pillLight}>
              <Icon name="whatsapp" className="size-4 text-[#1f9d55]" />
              <span>Get A Quotation</span>
            </a>
          </div>
          <dl className="mt-14 grid max-w-md grid-cols-2 gap-8 text-sm">
            <div>
              <dt className="text-on-ink">Call or WhatsApp</dt>
              <dd className="mt-1 font-semibold text-white">{business.phones[0].label}</dd>
            </div>
            <div>
              <dt className="text-on-ink">Also in</dt>
              <dd className="mt-1 font-semibold text-white">Livingstone</dd>
            </div>
          </dl>
        </div>
        <div className="rise rounded-3xl bg-ink-soft p-8 shadow-2xl sm:p-10" style={{ animationDelay: "120ms" }}>
          <TimberStack />
          <p className="mt-6 text-sm text-on-ink">Every common size in stock, cut and ready to collect or deliver.</p>
        </div>
      </div>
    </section>
  )
}

export function Prices({ quantities, onChange }: { quantities: Record<string, number>; onChange: (id: string, qty: number) => void }) {
  return (
    <section id="prices" className="bg-sand py-24 lg:py-32">
      <div className={container}>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Timber prices</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Prices per piece in kwacha. Pick how many you need and send the list to us on WhatsApp for a final quote.
          </p>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {timber.map(t => {
            const qty = quantities[t.id] ?? 0
            return (
              <li key={t.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-md">
                <div className="flex h-28 items-center justify-center rounded-xl bg-sand">
                  <TimberEnd width={t.width} depth={t.depth} scale={0.7} />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight">{t.width} × {t.depth} mm</h3>
                  <p className="text-2xl font-bold text-timber-deep">{kwacha(t.price)}</p>
                </div>
                <p className="mt-2 text-sm text-muted">{timberUses[t.id]}</p>
                <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                  <span className="text-sm text-muted">{qty ? `${qty} × ${kwacha(t.price)} = ${kwacha(qty * t.price)}` : "How many?"}</span>
                  <div className="flex items-center gap-1 rounded-full bg-sand p-1">
                    <button type="button" aria-label={`Fewer ${t.id}`} onClick={() => onChange(t.id, Math.max(0, qty - 1))} disabled={!qty}
                      className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-white disabled:opacity-40">
                      <Icon name="minus" className="size-4" />
                    </button>
                    <input
                      aria-label={`Quantity of ${t.id}`} inputMode="numeric" value={qty || ""} placeholder="0"
                      onChange={e => onChange(t.id, Math.min(9999, Number(e.target.value.replace(/\D/g, "")) || 0))}
                      className="w-12 bg-transparent text-center text-base font-semibold outline-none"
                    />
                    <button type="button" aria-label={`More ${t.id}`} onClick={() => onChange(t.id, qty + 1)}
                      className="grid size-9 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-ink-soft">
                      <Icon name="plus" className="size-4" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-8 text-sm text-muted">Prices can change with supply. We confirm the price when you order.</p>
      </div>
    </section>
  )
}

export function OrderBar({ quantities }: { quantities: Record<string, number> }) {
  const lines = timber.filter(t => (quantities[t.id] ?? 0) > 0)
  if (!lines.length) return null
  const pieces = lines.reduce((n, t) => n + quantities[t.id], 0)
  const total = lines.reduce((n, t) => n + quantities[t.id] * t.price, 0)
  const message = [
    "Hello Chifunda Timber, I would like to order:",
    ...lines.map(t => `${quantities[t.id]} x ${t.width}x${t.depth} at ${kwacha(t.price)} = ${kwacha(quantities[t.id] * t.price)}`),
    `Estimated total: ${kwacha(total)}`,
    "Please confirm the price and delivery.",
  ].join("\n")
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="rise mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-full bg-ink py-2 pl-6 pr-2 text-white shadow-2xl">
        <p className="text-sm">
          <span className="font-semibold">{pieces} {pieces === 1 ? "piece" : "pieces"}</span>
          <span className="text-on-ink"> · about </span>
          <span className="font-semibold">{kwacha(total)}</span>
        </p>
        <a href={whatsappLink(message)} className={pillPrimary}>
          <Icon name="whatsapp" className="size-4" />
          <span>Send Order On WhatsApp</span>
        </a>
      </div>
    </div>
  )
}

export function Delivery() {
  return (
    <section className="bg-timber text-white">
      <div className={`${container} flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between`}>
        <div className="flex items-start gap-5">
          <Icon name="truck" className="mt-1 size-9 shrink-0" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Free timber delivery within Lusaka</h2>
            <p className="mt-2 max-w-xl text-white">We deliver timber orders free anywhere in Lusaka. Ask us about the minimum order and delivery outside Lusaka.</p>
          </div>
        </div>
        <a href={whatsappLink("Hello Chifunda Timber, I would like to arrange a delivery to ")} className={pillLight}>
          <span>Arrange Delivery</span>
        </a>
      </div>
    </section>
  )
}

export function Products() {
  return (
    <section id="products" className="py-24 lg:py-32">
      <div className={container}>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything for the build</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Timber is where we started. We also stock the hardware that goes with it, so one trip covers the site.</p>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(p => (
            <li key={p.name} className="rounded-2xl bg-white p-6 shadow-md">
              <div className="flex items-center gap-3">
                <Icon name={p.icon} className="size-5 shrink-0 text-timber" />
                <h3 className="font-semibold tracking-tight">{p.name}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Reasons() {
  return (
    <section className="bg-ink py-24 text-white lg:py-32">
      <div className={`${container} grid gap-16 lg:grid-cols-[1fr_1.4fr]`}>
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why builders buy here</h2>
          <p className="mt-4 text-lg leading-relaxed text-on-ink">Good timber, a fair price and an honest answer when you call.</p>
        </div>
        <ul className="grid gap-10 sm:grid-cols-2">
          {reasons.map(r => (
            <li key={r.title}>
              <div className="flex items-center gap-3">
                <Icon name="check" className="size-5 shrink-0 text-timber-light" />
                <h3 className="font-semibold">{r.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-on-ink">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="py-24 lg:py-32">
      <div className={container}>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Visit or call us</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Orders, enquiries and quotations by phone or WhatsApp.</p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {business.locations.map(l => (
            <div key={l.name} className="flex flex-col rounded-2xl bg-white p-8 shadow-md">
              <div className="flex items-center gap-3">
                <Icon name="pin" className="size-5 text-timber" />
                <h3 className="text-lg font-semibold">{l.name}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted">{l.lines.map(line => <span key={line} className="block">{line}</span>)}</p>
              <a href={mapLink(l.mapQuery)} target="_blank" rel="noreferrer" className="mt-auto pt-8 text-sm font-semibold text-timber-deep hover:text-ink">
                Get Directions
              </a>
            </div>
          ))}
          <div className="flex flex-col rounded-2xl bg-sand p-8 shadow-md">
            <div className="flex items-center gap-3">
              <Icon name="phone" className="size-5 text-timber" />
              <h3 className="text-lg font-semibold">Call or WhatsApp</h3>
            </div>
            <ul className="mt-4 space-y-2">
              {business.phones.map(p => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="text-lg font-semibold hover:text-timber-deep">{p.label}</a></li>
              ))}
            </ul>
            <a href={whatsappLink("Hello Chifunda Timber, ")} className={`${pillPrimary} mt-auto self-start`}>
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
        <p><span className="font-semibold text-white">{business.name}</span> · {business.tagline}</p>
        <p>© {new Date().getFullYear()} {business.shortName}</p>
      </div>
    </footer>
  )
}
