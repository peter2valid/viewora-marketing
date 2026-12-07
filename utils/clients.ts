// Clients whose logos appear on the site. Logos are white marks on a
// transparent background (public/images/clients), cut from the files the
// clients supplied. Add a client here only with their permission.

export interface Client {
  name: string
  logo: string
  /** Stored logo size in px (height is always 120); keeps the layout steady while loading. */
  width: number
  /** What they do, for screen readers and the alt text. */
  sector: string
  /** Display height on desktop, tuned by eye so square marks and long wordmarks look the same size. */
  h: number
}

export const CLIENTS: Client[] = [
  { name: 'Gertrude’s Children’s Hospital', logo: '/images/clients/gertrudes.png', h: 74, width: 166, sector: 'Children’s hospital' },
  { name: 'Kings Developers', logo: '/images/clients/kings-developers.png', h: 55, width: 281, sector: 'Property developer' },
  { name: 'Zelha Spin & Fitness', logo: '/images/clients/zelha.png', h: 53, width: 339, sector: 'Gym' },
  { name: 'Lean Energy', logo: '/images/clients/lean-energy.png', h: 58, width: 305, sector: 'Energy company' },
  { name: 'Halcyon Health Care Centre', logo: '/images/clients/halcyon.png', h: 48, width: 389, sector: 'Multispeciality hospital' },
  { name: 'House & Homes', logo: '/images/clients/house-and-homes.png', h: 77, width: 160, sector: 'Real estate' },
]
