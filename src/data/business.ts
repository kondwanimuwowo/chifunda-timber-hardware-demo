// Everything on the page comes from here: taken from the business's two Facebook pages,
// "Chifunda Timber and Hardware" and "Mwiza Timber And Hardware".

export const business = {
  name: "Chifunda Timber and Hardware Solutions",
  shortName: "Chifunda Timber",
  tagline: "Quality timber, affordable prices, reliable service.",
  phones: [
    { label: "0979 524 963", tel: "+260979524963" },
    { label: "0765 456 770", tel: "+260765456770" },
  ],
  whatsapp: "260979524963",
  locations: [
    {
      name: "Lusaka yard",
      lines: ["Buseko Market, along Lumumba Road", "Matero, Lusaka"],
      mapQuery: "Buseko Market, Lumumba Road, Lusaka, Zambia",
    },
    {
      name: "Livingstone store",
      lines: ["Call us for directions to the Livingstone store"],
      mapQuery: "Livingstone, Zambia",
    },
  ],
} as const

export type TimberSize = { id: string; width: number; depth: number; price: number }

// Sizes in millimetres, price in kwacha per piece, as posted on the Chifunda Timber and Hardware page.
export const timber: TimberSize[] = [
  { id: "150x50", width: 150, depth: 50, price: 220 },
  { id: "200x25", width: 200, depth: 25, price: 210 },
  { id: "100x50", width: 100, depth: 50, price: 140 },
  { id: "75x50", width: 75, depth: 50, price: 120 },
  { id: "100x25", width: 100, depth: 25, price: 105 },
  { id: "50x50", width: 50, depth: 50, price: 70 },
]

// Typical uses for each size, to help a homeowner pick. Not from the Facebook pages.
export const timberUses: Record<string, string> = {
  "150x50": "Roof trusses, rafters and floor joists",
  "200x25": "Fascia boards and wide shuttering",
  "100x50": "Wall framing, purlins and fencing rails",
  "75x50": "Light framing and brandering",
  "100x25": "Ceiling brandering and cladding",
  "50x50": "Battens, small frames and pegs",
}

export type ProductIcon = "timber" | "roof" | "cement" | "nails" | "window" | "pipe" | "paint" | "rebar"

export const products: { name: string; detail: string; icon: ProductIcon }[] = [
  { name: "Timber", detail: "Sawn timber in every common size for roofing, framing, fencing and carpentry.", icon: "timber" },
  { name: "Roofing sheets", detail: "Galvanised and coloured sheets, with the nails and ridges to fix them.", icon: "roof" },
  { name: "Cement and building supplies", detail: "Cement and the everyday materials a site goes through each week.", icon: "cement" },
  { name: "Reinforcement bar", detail: "Steel bar for slabs, columns and foundations.", icon: "rebar" },
  { name: "Doors and windows", detail: "Steel window frames and doors, ready to fit.", icon: "window" },
  { name: "Nails, screws and fasteners", detail: "Roofing nails, wire nails, screws and bolts by the kilo or the box.", icon: "nails" },
  { name: "Plumbing and electrical", detail: "Pipes, fittings and electrical accessories for a finished house.", icon: "pipe" },
  { name: "Paint and finishes", detail: "Paint and finishing materials for the last stage of the job.", icon: "paint" },
]

export const reasons = [
  { title: "Prices posted openly", body: "Our timber prices are on this page. You know the cost before you call." },
  { title: "Free delivery in Lusaka", body: "Buy timber from us and we deliver free within Lusaka. Ask about the minimum order." },
  { title: "Two stores", body: "Collect from Buseko Market in Matero, or from our store in Livingstone." },
  { title: "Trusted on site", body: "Builders, contractors, carpenters and homeowners buy their timber and hardware here." },
]
