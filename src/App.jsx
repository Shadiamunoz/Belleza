import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Precios from "./components/Precios";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans min-h-screen bg-[#F3F2EA]">
      <Navbar />
      <Hero />
      <Features />
      <Precios />
      <Footer />
    </div>
  );
}
