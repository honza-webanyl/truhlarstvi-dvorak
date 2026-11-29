export const SITE = {
  name: "Truhlářství Dvořák",
  nameNav: "TRUHLAŘSTVÍ DVOŘÁK",
  phone: "+420 774 812 390",
  phoneHref: "tel:+420774812390",
  email: "info@truhlarstvi-dvorak-brno.cz",
  emailHref: "mailto:info@truhlarstvi-dvorak-brno.cz",
  address: "Kšírova 245/18, 619 00 Brno-jih",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=K%C5%A1%C3%ADrova%20245%2F18%2C%20619%2000%20Brno-jih",
  hours: "Po–Pá: 7:30 – 16:30",
  rating: "4.9",
  reviews: "68",
} as const;

export const NAV = [
  { href: "#sluzby", label: "Služby" },
  { href: "#realizace", label: "Realizace" },
  { href: "#postup", label: "Postup" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    title: "Kuchyně na míru",
    detail: "Masiv dub, kování Blum, montáž na klíč",
    price: "od 95 000 Kč",
  },
  {
    title: "Vestavěné skříně a šatny",
    detail: "Od podlahy ke stropu, LED osvětlení",
    price: "od 28 000 Kč",
  },
  {
    title: "Jídelní stoly a nábytek z masivu",
    detail: "Dub, jasan, ořech, olej Osmo",
    price: "od 18 000 Kč",
  },
  {
    title: "Zaměření a 3D vizualizace zdarma",
    detail: "Brno a okolí",
    price: "0 Kč při realizaci",
  },
] as const;

export const GALLERY = [
  {
    id: "g1",
    title: "Kuchyně Brno-Komín",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
    alt: "Moderní dubová kuchyně — Brno-Komín",
  },
  {
    id: "g2",
    title: "Vestavěná šatna Masarykova čtvrť",
    image:
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1400&q=80",
    alt: "Vestavěná šatna — Masarykova čtvrť",
  },
  {
    id: "g3",
    title: "Dubový stůl Žabovřesky",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    alt: "Dubový jídelní stůl — Žabovřesky",
  },
  {
    id: "g4",
    title: "Koupelnová sestava Královo Pole",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Koupelnová sestava — Královo Pole",
  },
] as const;

export const PROCESS = [
  {
    n: "01",
    title: "Zaměření na místě zdarma",
    text: "Přijedeme, změříme prostor a projdeme, jak domácnost funguje denně.",
  },
  {
    n: "02",
    title: "3D návrh a přesná cena",
    text: "Vizualizace, materiály a pevná kalkulace — bez dohadů po montáži.",
  },
  {
    n: "03",
    title: "Výroba v brněnské dílně",
    text: "Nábytek vzniká na Kšírové. Kontrolujeme každý spoj před odvozem.",
  },
  {
    n: "04",
    title: "Čistá montáž na klíč",
    text: "Dovezeme, smontujeme a uklidíme. Odcházíme, až vše sedí na milimetr.",
  },
] as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80";
