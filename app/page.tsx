import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projekty from "@/components/Projekty";
import Oferta from "@/components/Oferta";
import Kontakt from "@/components/Kontakt";
import DodatkoweProjekty from "@/components/DodatkoweProjekty";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projekty />
        <Oferta />
        <Kontakt />
        <DodatkoweProjekty />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
