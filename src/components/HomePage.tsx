import { useState } from "react"
import { Delivery, Footer, Header, Hero, OrderBar, Prices, Products, Reasons, Visit } from "./Sections"

export function HomePage() {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const setQuantity = (id: string, qty: number) => setQuantities(q => ({ ...q, [id]: qty }))
  const ordering = Object.values(quantities).some(Boolean)
  return (
    <>
      <Header />
      <main className={ordering ? "pb-24" : undefined}>
        <Hero />
        <Prices quantities={quantities} onChange={setQuantity} />
        <Delivery />
        <Products />
        <Reasons />
        <Visit />
      </main>
      <Footer />
      <OrderBar quantities={quantities} />
    </>
  )
}
