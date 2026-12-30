// Everything on the page comes from here: taken from the business's two Facebook pages,
// "Chifunda Timber and Hardware" and "Mwiza Timber And Hardware". Photos are theirs, from those pages.

export const business = {
  name: "Chifunda Timber and Hardware Solutions",
  shortName: "Chifunda Timber",
  tagline: "Quality timber, affordable prices, reliable service.",
  phones: [
    { label: "0979 524 963", tel: "+260979524963" },
    { label: "0765 456 770", tel: "+260765456770" },
  ],
  whatsapp: "260979524963",
  facebookFollowers: "8,800",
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

export type SheetColour = { id: string; name: string; swatch: string; photo: string }

export const sheetColours: SheetColour[] = [
  { id: "sheet-blue", name: "Blue", swatch: "#1f5fbf", photo: "/photos/sheets-blue.webp" },
  { id: "sheet-green", name: "Green", swatch: "#2f9c78", photo: "/photos/sheets-green.webp" },
  { id: "sheet-black", name: "Black", swatch: "#1c1c1c", photo: "/photos/sheets-black.webp" },
  { id: "sheet-grey", name: "Charcoal grey", swatch: "#4b5258", photo: "/photos/sheets-grey.webp" },
  { id: "sheet-silver", name: "Galvanised silver", swatch: "#b9c3cc", photo: "/photos/sheets-silver.webp" },
]

// Items quoted on request: no price posted, so the order carries a quantity only.
export type HardwareItem = { id: string; name: string; detail: string; unit: string; photo: string }

export const hardware: HardwareItem[] = [
  { id: "door-teak", name: "Panel doors, light finish", detail: "Panel doors in a varnished light wood finish.", unit: "doors", photo: "/photos/door-teak.webp" },
  { id: "door-dark", name: "Panel doors, dark finish", detail: "Panel doors in a deep mahogany finish.", unit: "doors", photo: "/photos/doors-dark.webp" },
  { id: "window-frames", name: "Steel window frames", detail: "Steel window frames, ready to fit.", unit: "frames", photo: "/photos/window-frames.webp" },
  { id: "rebar", name: "Reinforcement bar", detail: "Steel bar for slabs, columns and foundations.", unit: "lengths", photo: "/photos/rebar.webp" },
  { id: "poles", name: "Timber poles", detail: "Round poles for fencing, shades and scaffolding.", unit: "poles", photo: "/photos/poles.webp" },
  { id: "shutter-boards", name: "Shutter boards", detail: "Faced boards for slab and column shuttering.", unit: "boards", photo: "/photos/shutter-boards.webp" },
]

export const alsoStocked = ["Cement", "Roofing nails", "Ridges", "Wire nails", "Screws and bolts", "Plumbing fittings", "Electrical accessories", "Paint"]

export type Photo = { src: string; alt: string; caption?: string }

export const hero: Photo = { src: "/photos/truck-loaded.webp", alt: "A flatbed truck loaded with Chifunda timber, ready to leave the yard" }

export const yard: Photo[] = [
  { src: "/photos/yard-logs.webp", alt: "Logs waiting to be sawn at the yard", caption: "Logs waiting for the saw" },
  { src: "/photos/yard-shed.webp", alt: "Sawn timber racked under the shed at the yard", caption: "Racked under the shed" },
  { src: "/photos/stack-square.webp", alt: "End view of a stack of square-cut timber", caption: "Square-cut timber" },
  { src: "/photos/planks-close.webp", alt: "Close view of freshly sawn planks", caption: "Freshly sawn planks" },
  { src: "/photos/yard-cutting.webp", alt: "A worker sorting planks in the yard", caption: "Sorting planks in the yard" },
  { src: "/photos/stack-tall.webp", alt: "A tall stack of 50 by 50 battens", caption: "50 x 50 battens" },
  { src: "/photos/planks-clean.webp", alt: "Planed planks stacked on a concrete floor", caption: "Boards stacked flat" },
  { src: "/photos/yard-loading.webp", alt: "Workers stacking timber in the yard", caption: "Stacking timber for the next load" },
]

export const deliveryPhotos: Photo[] = [
  { src: "/photos/truck-stacked.webp", alt: "A truck bed packed to the top with sawn timber" },
  { src: "/photos/truck-street.webp", alt: "A loaded truck on the road with timber" },
]

export const roofs: Photo[] = [
  { src: "/photos/house-blue-roof.webp", alt: "A finished house with a blue hip roof" },
  { src: "/photos/house-red-roof.webp", alt: "A house with a new red roof" },
  { src: "/photos/house-red-roof-2.webp", alt: "A second house with a red roof going up" },
]

export const stats = [
  { value: "6", label: "timber sizes, priced openly" },
  { value: "2", label: "stores, Lusaka and Livingstone" },
  { value: business.facebookFollowers, label: "people follow us on Facebook" },
  { value: "Free", label: "timber delivery within Lusaka" },
]
