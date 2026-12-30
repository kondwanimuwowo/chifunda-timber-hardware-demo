import { useEffect, useState } from "react"
import { kwacha, whatsappLink } from "../lib/links"
import { type Delivery, type OrderLine, orderMessage, pricedTotal } from "../lib/order"
import { Icon } from "./Icon"
import { pillOrange, pillWhatsapp } from "./ui"

export function OrderBar({ lines, onOpen }: { lines: OrderLine[]; onOpen: () => void }) {
  if (!lines.length) return null
  const total = pricedTotal(lines)
  const items = lines.reduce((n, l) => n + l.qty, 0)
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="rise mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-full bg-ink py-2 pl-6 pr-2 text-white shadow-2xl">
        <p className="text-sm">
          <span className="font-semibold">{items} {items === 1 ? "item" : "items"}</span>
          {total > 0 && <><span className="text-on-ink">, timber about </span><span className="font-semibold">{kwacha(total)}</span></>}
        </p>
        <button type="button" onClick={onOpen} className={pillOrange}>
          <Icon name="list" className="size-4" />
          <span>Review Order</span>
        </button>
      </div>
    </div>
  )
}

export function OrderSheet({ lines, reference, onRemove, onClose }: {
  lines: OrderLine[]; reference: string; onRemove: (id: string) => void; onClose: () => void
}) {
  const [name, setName] = useState("")
  const [delivery, setDelivery] = useState<Delivery>({ mode: "deliver", area: "" })
  const total = pricedTotal(lines)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  useEffect(() => { if (!lines.length) onClose() }, [lines.length, onClose])

  const field = "mt-2 w-full rounded-2xl bg-sand px-4 py-3 text-base outline-none focus:shadow-[0_0_0_2px_var(--color-timber)]"

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="order-title">
      <button type="button" aria-label="Close order" onClick={onClose} className="absolute inset-0 cursor-default bg-ink/60" />
      <div className="sheet-up relative flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 bg-ink px-6 py-5 text-white">
          <div>
            <h2 id="order-title" className="font-display text-2xl font-extrabold">Your order</h2>
            <p className="mt-1 text-sm text-on-ink">Reference {reference}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-ink-line hover:bg-ink-soft">
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-6">
          <ul className="space-y-3">
            {lines.map(l => (
              <li key={l.id} className="flex items-center justify-between gap-4 rounded-2xl bg-sand px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{l.qty} x {l.label}</p>
                  <p className="text-sm text-muted">{l.price === undefined ? "Price on request" : kwacha(l.price * l.qty)}</p>
                </div>
                <button type="button" onClick={() => onRemove(l.id)} aria-label={`Remove ${l.label}`} className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-white hover:text-ink">
                  <Icon name="close" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
          {total > 0 && (
            <p className="mt-4 flex items-baseline justify-between px-1">
              <span className="text-sm text-muted">Timber estimate</span>
              <span className="font-display text-2xl font-black">{kwacha(total)}</span>
            </p>
          )}
          <label className="mt-8 block text-sm font-semibold">
            Your name
            <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="For example, Mary Banda" className={field} />
          </label>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Delivery</legend>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-sand p-1">
              {(["deliver", "collect"] as const).map(mode => (
                <button key={mode} type="button" onClick={() => setDelivery(d => ({ ...d, mode }))} aria-pressed={delivery.mode === mode}
                  className={`rounded-full py-2.5 text-sm font-semibold transition-colors ${delivery.mode === mode ? "bg-ink text-white shadow-md" : "text-muted hover:text-ink"}`}>
                  {mode === "deliver" ? "Deliver To Me" : "I Will Collect"}
                </button>
              ))}
            </div>
            {delivery.mode === "deliver" ? (
              <label className="mt-4 block text-sm text-muted">
                Area or town
                <input value={delivery.area} onChange={e => setDelivery(d => ({ ...d, area: e.target.value }))} placeholder="For example, Chalala, Lusaka" className={`${field} text-ink`} />
              </label>
            ) : (
              <p className="mt-4 text-sm text-muted">Collect from Buseko Market, along Lumumba Road, Matero.</p>
            )}
          </fieldset>
        </div>
        <div className="px-6 pb-6 pt-2">
          <a href={whatsappLink(orderMessage(lines, name, delivery, reference))} target="_blank" rel="noreferrer" className={`${pillWhatsapp} w-full py-4 text-base`}>
            <Icon name="whatsapp" className="size-5" />
            <span>Send Order On WhatsApp</span>
          </a>
          <p className="mt-3 text-center text-xs text-muted">Nothing is paid here. We confirm prices and delivery with you on WhatsApp.</p>
        </div>
      </div>
    </div>
  )
}
