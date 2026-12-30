import type { ReactNode } from "react"
import { Icon } from "./Icon"

export const container = "mx-auto w-full max-w-7xl px-6 lg:px-10"
export const pill = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
export const pillOrange = `${pill} bg-timber text-ink hover:bg-timber-light focus-visible:outline-timber`
export const pillWhite = `${pill} bg-white text-ink hover:bg-sand focus-visible:outline-white`
export const pillWhatsapp = `${pill} bg-whatsapp text-white hover:bg-whatsapp-deep focus-visible:outline-whatsapp`

export function SectionHeading({ title, children, dark = false }: { title: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {children && <p className={`mt-6 text-lg leading-relaxed ${dark ? "text-on-ink" : "text-muted"}`}>{children}</p>}
    </div>
  )
}

export function Stepper({ label, value, onChange, dark = false }: { label: string; value: number; onChange: (n: number) => void; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-1 rounded-full p-1 ${dark ? "bg-ink-line" : "bg-sand"}`}>
      <button type="button" aria-label={`Fewer ${label}`} onClick={() => onChange(Math.max(0, value - 1))} disabled={!value}
        className={`grid size-9 place-items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:text-on-ink ${dark ? "text-white hover:bg-ink-soft" : "text-ink hover:bg-white"}`}>
        <Icon name="minus" className="size-4" />
      </button>
      <input
        aria-label={`Quantity of ${label}`} inputMode="numeric" value={value || ""} placeholder="0"
        onChange={e => onChange(Math.min(9999, Number(e.target.value.replace(/\D/g, "")) || 0))}
        className={`w-12 bg-transparent text-center text-base font-semibold outline-none ${dark ? "text-white placeholder:text-on-ink" : ""}`}
      />
      <button type="button" aria-label={`More ${label}`} onClick={() => onChange(value + 1)}
        className="grid size-9 place-items-center rounded-full bg-timber text-ink transition-colors hover:bg-timber-light">
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  )
}
