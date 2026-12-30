import { hardware, sheetColours, timber } from "../data/business"
import { kwacha } from "./links"

export type Quantities = Record<string, number>

export type Delivery = { mode: "deliver" | "collect"; area: string }

export type OrderLine = { id: string; label: string; qty: number; unit: string; price?: number }

const catalog: Record<string, Omit<OrderLine, "qty">> = Object.fromEntries([
  ...timber.map(t => [t.id, { id: t.id, label: `${t.width} x ${t.depth} timber`, unit: "pcs", price: t.price }]),
  ...sheetColours.map(c => [c.id, { id: c.id, label: `${c.name} roofing sheets`, unit: "sheets" }]),
  ...hardware.map(h => [h.id, { id: h.id, label: h.name, unit: h.unit }]),
])

export function orderLines(quantities: Quantities): OrderLine[] {
  return Object.entries(quantities)
    .filter(([id, qty]) => qty > 0 && catalog[id])
    .map(([id, qty]) => ({ ...catalog[id], qty }))
}

export const pricedTotal = (lines: OrderLine[]) => lines.reduce((n, l) => n + (l.price ?? 0) * l.qty, 0)

export function newReference() {
  const d = new Date()
  const day = `${String(d.getDate()).padStart(2, "0")}${String(d.getMonth() + 1).padStart(2, "0")}`
  return `CT-${day}-${Math.floor(1000 + Math.random() * 9000)}`
}

export function orderMessage(lines: OrderLine[], name: string, delivery: Delivery, reference: string) {
  const total = pricedTotal(lines)
  const quoted = lines.some(l => l.price === undefined)
  return [
    `Hello Chifunda Timber, this is ${name.trim() || "a customer"}. I would like to order:`,
    "",
    ...lines.map(l => l.price === undefined
      ? `- ${l.label}: ${l.qty} (please quote)`
      : `- ${l.qty} x ${l.label} at ${kwacha(l.price)} = ${kwacha(l.price * l.qty)}`),
    "",
    total ? `Timber estimate: ${kwacha(total)}${quoted ? ", plus the quoted items" : ""}` : "Please quote the items above.",
    delivery.mode === "deliver"
      ? `Delivery to: ${delivery.area.trim() || "please ask me for the address"}`
      : "I will collect from Buseko Market, Matero.",
    `Order reference: ${reference}`,
  ].join("\n")
}
