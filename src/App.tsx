import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { CustomPrinting } from "./components/CustomPrinting";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Industries } from "./components/Industries";
import { ManufacturingProcess } from "./components/ManufacturingProcess";
import { MobileStickyBar } from "./components/MobileStickyBar";
import { Products } from "./components/Products";
import { Quality } from "./components/Quality";
import { QuoteForm } from "./components/QuoteForm";
import { TrustStrip } from "./components/TrustStrip";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { WhyPremiya } from "./components/WhyPremiya";

function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Products />
        <CustomPrinting />
        <Industries />
        <WhyPremiya />
        <ManufacturingProcess />
        <Quality />
        <Gallery />
        <About />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyBar />
    </div>
  );
}

export default App;
