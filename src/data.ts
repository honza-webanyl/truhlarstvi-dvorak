export const SITE = {
  name: "Truhlářství Dvořák",
  phone: "+420 774 812 390",
  phoneHref: "tel:+420774812390",
  email: "info@truhlarstvi-dvorak-brno.cz",
  emailHref: "mailto:info@truhlarstvi-dvorak-brno.cz",
  address: "Kšírova 245/18, 619 00 Brno-jih",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=K%C5%A1%C3%ADrova%20245%2F18%2C%20619%2000%20Brno-jih",
  hours: "Po–Pá 7:30–16:30",
  rating: "4.9",
  reviews: "68",
} as const;

export const NAV = [
  { href: "#sluzby", label: "Služby" },
  { href: "#cenik", label: "Ceník" },
  { href: "#realizace", label: "Realizace" },
  { href: "#postup", label: "Postup" },
  { href: "#reference", label: "Reference" },
  { href: "#faq", label: "Často kladené otázky" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    title: "Kuchyně na míru",
    text: "Výběrový dub a jasan, Blum Legrabox, desky na milimetr. Od zaměření po montáž.",
    price: "od 95 000 Kč",
  },
  {
    title: "Vestavěné skříně a šatny",
    text: "Od podlahy ke stropu, tiché systémy a LED. Sedí na milimetr.",
    price: "od 28 000 Kč",
  },
  {
    title: "Jídelní stoly z masivu",
    text: "Dub a ořech tl. 40 mm, olej Osmo. Stabilní konstrukce na míru.",
    price: "od 18 000 Kč",
  },
  {
    title: "Koupelnový a solitérní nábytek",
    text: "Úprava do vlhka, skříňky pod umyvadlo, knihovny i předsíně.",
    price: "od 16 000 Kč",
  },
] as const;

export const PRICING = [
  { name: "Kuchyně na míru", price: "od 95 000 Kč", note: "5–7 týdnů" },
  { name: "Vestavěné skříně a šatny", price: "od 28 000 Kč", note: "3–4 týdny" },
  { name: "Jídelní stoly z masivu", price: "od 18 000 Kč", note: "3–5 týdnů" },
  { name: "Koupelnový nábytek", price: "od 16 000 Kč", note: "3–4 týdny" },
  { name: "Zaměření a 3D návrh", price: "0 Kč", note: "při realizaci" },
] as const;

export const PROCESS = [
  { n: "01", title: "Zaměření", text: "Přijedeme, změříme prostor a projdeme provoz domácnosti." },
  { n: "02", title: "Návrh", text: "3D vizualizace, materiály a pevná kalkulace bez dohadů." },
  { n: "03", title: "Výroba", text: "Nábytek vzniká v dílně na Kšírové — kontrolujeme každý spoj." },
  { n: "04", title: "Montáž", text: "Dovezeme, smontujeme a uklidíme. Odcházíme, až vše sedí." },
] as const;

export const GALLERY = [
  {
    id: "g1",
    title: "Dubová kuchyně",
    place: "Brno-Komín",
    material: "Masivní dub",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
    alt: "Dubová kuchyně na míru — Brno-Komín",
  },
  {
    id: "g2",
    title: "Šatna",
    place: "Masarykova čtvrť",
    material: "Dubová dýha",
    image:
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1400&q=80",
    alt: "Vestavěná šatna — Masarykova čtvrť",
  },
  {
    id: "g3",
    title: "Jídelní stůl",
    place: "Žabovřesky",
    material: "Dub 40 mm · Osmo",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    alt: "Masivní jídelní stůl — Žabovřesky",
  },
  {
    id: "g4",
    title: "Koupelna",
    place: "Královo Pole",
    material: "Lak do vlhka",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Koupelnový nábytek — Královo Pole",
  },
] as const;

export const REVIEWS = [
  {
    stars: "4.9",
    text: "Kuchyně přesně podle 3D návrhu. Montáž čistá, termín drželi.",
    author: "T. Nováková",
    place: "Brno-Žabovřesky",
  },
  {
    stars: "4.9",
    text: "Vestavěná šatna od podlahy ke stropu. Sedí na milimetr.",
    author: "M. Horák",
    place: "Brno-Královo Pole",
  },
] as const;

export const FAQ = [
  {
    q: "Jak dlouho trvá výroba kuchyně?",
    a: "Obvykle 5–7 týdnů od schválení návrhu. Přesný termín dostanete v kalkulaci.",
  },
  {
    q: "Je zaměření opravdu zdarma?",
    a: "Ano — při následné realizaci je zaměření i 3D návrh zdarma.",
  },
  {
    q: "Jezdíte i mimo Brno?",
    a: "Ano, po Brně a okolí. Vzdálenější zakázky domluvíme individuálně.",
  },
  {
    q: "Jaké materiály používáte?",
    a: "Výběrový dub, jasan, dýhy, Blum kování a olej Osmo. Varianty projdeme při návrhu.",
  },
] as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80";
