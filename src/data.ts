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
  { href: "#faq", label: "Často kladené otázky" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    title: "Kuchyně na míru",
    text: "Masiv dub, kování Blum, montáž na klíč včetně spotřebičů.",
    price: "od 95 000 Kč",
  },
  {
    title: "Vestavěné skříně a šatny",
    text: "Od podlahy ke stropu, tiché výsuvy a LED osvětlení.",
    price: "od 28 000 Kč",
  },
  {
    title: "Jídelní stoly z masivu",
    text: "Dub, jasan, ořech. Olej Osmo, tloušťka 40 mm.",
    price: "od 18 000 Kč",
  },
  {
    title: "Koupelnový a solitérní nábytek",
    text: "Úprava do vlhka, skříňky pod umyvadlo, knihovny, předsíně.",
    price: "od 16 000 Kč",
  },
  {
    title: "Zaměření a 3D návrh",
    text: "Na místě v Brně a okolí. Při realizaci neúčtujeme.",
    price: "0 Kč při realizaci",
  },
] as const;

export const MATERIALS = [
  { name: "Dub a jasan", text: "Výběrové fošny, klížené panely, viditelné letokruhy." },
  { name: "Blum Legrabox", text: "Tiché výsuvy, přesné dorazy, celoživotní chod." },
  { name: "Osmo olej", text: "Povrch, který se dá opravit — bez laku, který se loupe." },
  { name: "3D návrh", text: "Vidíte kuchyni dřív, než se otevře první fošna." },
] as const;

export const PROCESS = [
  { n: "01", title: "Zaměření", text: "Přijedeme, změříme prostor a projdeme provoz domácnosti." },
  { n: "02", title: "Návrh", text: "3D vizualizace, materiály a pevná kalkulace bez dohadů." },
  { n: "03", title: "Výroba", text: "V dílně na Kšírové. Kontrolujeme každý spoj." },
  { n: "04", title: "Montáž", text: "Dovezeme, smontujeme a uklidíme. Až sedí na milimetr." },
] as const;

export const GALLERY = [
  {
    id: "g1",
    title: "Kuchyně Brno-Komín",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
    alt: "Dubová kuchyně na míru — Brno-Komín",
  },
  {
    id: "g2",
    title: "Šatna Masarykova čtvrť",
    image:
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1400&q=80",
    alt: "Vestavěná šatna — Masarykova čtvrť",
  },
  {
    id: "g3",
    title: "Stůl Žabovřesky",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    alt: "Dubový jídelní stůl — Žabovřesky",
  },
  {
    id: "g4",
    title: "Koupelna Královo Pole",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Koupelnový nábytek — Královo Pole",
  },
] as const;

export const FAQ = [
  {
    q: "Jak dlouho trvá výroba kuchyně?",
    a: "Obvykle 5–7 týdnů od schválení návrhu. Termín dostanete v kalkulaci.",
  },
  {
    q: "Je zaměření opravdu zdarma?",
    a: "Ano — při následné realizaci je zaměření i 3D návrh zdarma.",
  },
  {
    q: "Jezdíte i mimo Brno?",
    a: "Ano, po Brně a okolí. Vzdálenější zakázky domluvíme individuálně.",
  },
] as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80";
