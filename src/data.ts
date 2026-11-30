export const SITE = {
  name: "Truhlářství Dvořák",
  phone: "+420 774 812 390",
  phoneHref: "tel:+420774812390",
  email: "info@truhlarstvi-dvorak-brno.cz",
  address: "Kšírova 245/18, Brno-jih",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=K%C5%A1%C3%ADrova+245%2F18+Brno",
  hours: "Po–Pá 7:30–16:30",
  rating: "4.9",
  reviews: 68,
} as const;

export const NAV = [
  { href: "#realizace", label: "Realizace" },
  { href: "#cenik", label: "Ceník" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80";

export const WORKS = [
  {
    n: "01",
    title: "Kuchyně na míru",
    text: "Linka podle půdorysu, dvířka z masivu nebo lakované MDF, úložný prostor až do stropu.",
    price: "od 95 000 Kč",
    tags: ["Masiv / lak", "3D návrh", "Montáž"],
    img: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
  },
  {
    n: "02",
    title: "Vestavěné skříně a šatny",
    text: "Šatna nebo skříň do niky — čisté linie, pevné police, posuvné nebo otevírací dveře.",
    price: "od 28 000 Kč",
    tags: ["Na míru", "Posuv / otevírací", "Brno"],
    img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    n: "03",
    title: "Jídelní stoly z masivu",
    text: "Dub, jasan nebo ořech. Deska, nohy a povrchová úprava podle místnosti.",
    price: "od 18 000 Kč",
    tags: ["Dub / jasan", "Ruční broušení", "Lak / olej"],
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    n: "04",
    title: "Obývací sestavy a solitéry",
    text: "TV stěny, komody, koupelnový nábytek — stejná dílna, stejná přesnost spojů.",
    price: "individuálně",
    tags: ["Zakázka", "Montáž", "Dílna Brno"],
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export const PRICES = [
  { title: "Zaměření a 3D návrh", price: "0 Kč při realizaci" },
  { title: "Konzultace v dílně", price: "1 500 Kč" },
  { title: "Kuchyně na míru", price: "od 95 000 Kč" },
  { title: "Vestavěné skříně a šatny", price: "od 28 000 Kč" },
  { title: "Jídelní stoly z masivu", price: "od 18 000 Kč" },
  { title: "Realizace na míru", price: "individuální nabídka" },
] as const;

export const STEPS = [
  { n: "01", title: "Zaměření", text: "Přijedu, změřím místnost a domluvíme materiál." },
  { n: "02", title: "Návrh", text: "Dostanete 3D návrh a jasnou cenu před výrobou." },
  { n: "03", title: "Výroba", text: "Dílo vzniká v dílně na Kšírové — kontrola každého spoje." },
  { n: "04", title: "Montáž", text: "Dovezu, usadím a předám hotové. Úklid po sobě." },
] as const;

export const REVIEWS = [
  {
    name: "Martina K.",
    text: "Kuchyně přesně podle domluvy. Termín drželi a spoje jsou čisté.",
  },
  {
    name: "Petr H.",
    text: "Vestavěná skříň do niky — žádná mezera, dveře jezdí tiše.",
  },
  {
    name: "Jana S.",
    text: "Stůl z dubu je těžký, rovný a voní dřevem. Doporučuju.",
  },
] as const;

export const FAQ = [
  {
    q: "Kolik stojí kuchyně na míru?",
    a: "Orientace od 95 000 Kč podle metráže, materiálu a spotřebičů. Přesnou cenu dostanete po zaměření a 3D návrhu.",
  },
  {
    q: "Jak dlouho trvá výroba?",
    a: "Obvykle 6–10 týdnů od schválení návrhu. Termín napíšeme do nabídky a držíme ho.",
  },
  {
    q: "Je zaměření opravdu zdarma?",
    a: "Ano — při následné realizaci je zaměření i 3D návrh zdarma. Samostatná konzultace v dílně stojí 1 500 Kč.",
  },
  {
    q: "Jaká je záruka?",
    a: "Na konstrukci a montáž dáváme 24 měsíců. Na povrchovou úpravu platí péče podle materiálu, kterou vám předám při předání.",
  },
  {
    q: "Pracujete jen v Brně?",
    a: "Hlavně Brno a okolí. Větší zakázky řešíme i dál — domluvíme se po telefonu.",
  },
  {
    q: "Jak spolupráce probíhá?",
    a: "Zavoláte nebo napíšete, zaměříme, schválíte návrh a cenu, vyrobíme v dílně a namontujeme u vás.",
  },
] as const;
