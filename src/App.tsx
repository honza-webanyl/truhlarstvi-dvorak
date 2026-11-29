import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import {
  Contact,
  Faq,
  Footer,
  Gallery,
  Pricing,
  Process,
  Reviews,
  Services,
  WebanylBadge,
  usePageMotion,
} from "./components/Sections";

export default function App() {
  usePageMotion();

  return (
    <>
      <a href="#uvod" className="skip-link">
        Přeskočit na obsah
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Gallery />
        <Process />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WebanylBadge />
    </>
  );
}
