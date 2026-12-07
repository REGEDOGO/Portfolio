import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Oferta from "@/components/Oferta";
import Projekty from "@/components/Projekty";
import Kontakt from "@/components/Kontakt";
import DodatkoweProjekty from "@/components/DodatkoweProjekty";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div className="sash" aria-hidden="true" />
      <Oferta />
      <div className="sash" aria-hidden="true" />
      <Projekty />
      <div className="sash" aria-hidden="true" />
      <Kontakt />
      <DodatkoweProjekty />
      <Footer />
      <BackToTop />
    </main>
  );
}
