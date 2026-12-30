import { useCallback, useState } from "react"
import { newReference, orderLines, type Quantities } from "../lib/order"
import { Hardware, Roofing, TimberOrder } from "./Catalog"
import { OrderBar, OrderSheet } from "./OrderSheet"
import { Delivery, Footer, OfficialNumbers, Roofs, Visit, Yard } from "./Story"
import { Header, Hero, PriceStrip, Stats } from "./Top"

export function HomePage() {
  const [quantities, setQuantities] = useState<Quantities>({})
  const [open, setOpen] = useState(false)
  const [reference] = useState(newReference)
  const setQuantity = (id: string, qty: number) => setQuantities(q => ({ ...q, [id]: qty }))
  const close = useCallback(() => setOpen(false), [])
  const lines = orderLines(quantities)
  return (
    <>
      <Header />
      <main className={lines.length ? "pb-24" : undefined}>
        <Hero />
        <PriceStrip />
        <Stats />
        <TimberOrder quantities={quantities} onChange={setQuantity} />
        <Roofing quantities={quantities} onChange={setQuantity} />
        <Hardware quantities={quantities} onChange={setQuantity} />
        <Delivery />
        <Yard />
        <Roofs />
        <OfficialNumbers />
        <Visit />
      </main>
      <Footer />
      {!open && <OrderBar lines={lines} onOpen={() => setOpen(true)} />}
      {open && <OrderSheet lines={lines} reference={reference} onRemove={id => setQuantity(id, 0)} onClose={close} />}
    </>
  )
}
