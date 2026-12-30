import { useState } from "react"
import { alsoStocked, hardware, sheetColours, timber, timberUses } from "../data/business"
import { kwacha } from "../lib/links"
import type { Quantities } from "../lib/order"
import { TimberEnd } from "./TimberEnd"
import { SectionHeading, Stepper, container } from "./ui"

type OrderProps = { quantities: Quantities; onChange: (id: string, qty: number) => void }

export function TimberOrder({ quantities, onChange }: OrderProps) {
  return (
    <section id="order" className="scroll-mt-16 bg-sand py-24 lg:py-32">
      <div className={container}>
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading title="Build your order">
            Pick the sizes and how many pieces you need. Add sheets, doors or steel further down, then send the whole list to us on WhatsApp.
          </SectionHeading>
          <img src="/photos/planks-close.webp" alt="Freshly sawn planks at the yard" className="hidden h-44 w-full rounded-3xl object-cover shadow-lg lg:block" />
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {timber.map(t => {
            const qty = quantities[t.id] ?? 0
            return (
              <li key={t.id} className={`flex flex-col rounded-3xl bg-white p-6 transition-shadow ${qty ? "shadow-xl" : "shadow-md"}`}>
                <div className="flex h-32 items-center justify-center rounded-2xl bg-ink">
                  <TimberEnd width={t.width} depth={t.depth} scale={1} tone="#e4a35c" grain="#a6612a" />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight">{t.width} x {t.depth}</h3>
                  <p className="font-display text-2xl font-black text-timber-deep">{kwacha(t.price)}</p>
                </div>
                <p className="mt-2 text-sm text-muted">{timberUses[t.id]}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="text-sm text-muted">{qty ? <><span className="font-semibold text-ink">{kwacha(qty * t.price)}</span> for {qty}</> : "Per piece, in mm"}</span>
                  <Stepper label={`${t.id} timber`} value={qty} onChange={n => onChange(t.id, n)} />
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-10 text-sm text-muted">Prices can change with supply. We confirm the final price on WhatsApp before you pay anything.</p>
      </div>
    </section>
  )
}

export function Roofing({ quantities, onChange }: OrderProps) {
  const [selected, setSelected] = useState(sheetColours[0])
  const qty = quantities[selected.id] ?? 0
  const added = sheetColours.filter(c => (quantities[c.id] ?? 0) > 0)
  return (
    <section id="roofing" className="scroll-mt-16 bg-ink py-24 text-white lg:py-32">
      <div className={`${container} grid items-center gap-16 lg:grid-cols-2`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-soft shadow-2xl">
          {sheetColours.map(c => (
            <img key={c.id} src={c.photo} alt={`${c.name} roofing sheets`} loading="lazy"
              className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${c.id === selected.id ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
        <div>
          <SectionHeading title="Roofing sheets in your colour" dark>
            Coloured and galvanised sheets, with ridges and roofing nails to match. Tell us the length and how many, and we quote on WhatsApp.
          </SectionHeading>
          <div className="mt-12 flex flex-wrap gap-4" role="radiogroup" aria-label="Sheet colour">
            {sheetColours.map(c => (
              <button key={c.id} type="button" role="radio" aria-checked={c.id === selected.id} onClick={() => setSelected(c)}
                className={`flex items-center gap-3 rounded-full py-2 pl-2 pr-5 text-sm font-semibold transition-colors ${c.id === selected.id ? "bg-white text-ink" : "bg-ink-soft text-on-ink hover:bg-ink-line"}`}>
                <span className="size-7 rounded-full" style={{ backgroundColor: c.swatch, boxShadow: "inset 0 0 0 2px #ffffff" }} />
                {c.name}
              </button>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink-soft p-6">
            <div>
              <p className="font-semibold">{selected.name} sheets</p>
              <p className="mt-1 text-sm text-on-ink">Price on request</p>
            </div>
            <Stepper label={`${selected.name} sheets`} value={qty} onChange={n => onChange(selected.id, n)} dark />
          </div>
          {added.length > 0 && (
            <p className="mt-6 text-sm text-on-ink">
              On your order: {added.map(c => `${quantities[c.id]} ${c.name.toLowerCase()}`).join(", ")}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export function Hardware({ quantities, onChange }: OrderProps) {
  return (
    <section id="hardware" className="scroll-mt-16 py-24 lg:py-32">
      <div className={container}>
        <SectionHeading title="Doors, poles and steel">
          The rest of the build, from the same yard. These are quoted on request, so add what you need and we reply with prices.
        </SectionHeading>
        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {hardware.map(h => {
            const qty = quantities[h.id] ?? 0
            return (
              <li key={h.id} className={`flex flex-col overflow-hidden rounded-3xl bg-white transition-shadow ${qty ? "shadow-xl" : "shadow-md"}`}>
                <img src={h.photo} alt={h.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight">{h.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{h.detail}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="text-sm text-muted">{qty ? `${qty} ${h.unit}` : "Price on request"}</span>
                    <Stepper label={h.name} value={qty} onChange={n => onChange(h.id, n)} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mt-16 rounded-3xl bg-sand p-8 lg:p-10">
          <h3 className="font-semibold">Also in stock</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {alsoStocked.map(item => (
              <li key={item} className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
