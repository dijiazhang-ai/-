import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import TechSpecs from "./components/TechSpecs";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

export default function Home() {
  return (
    <main style={{ backgroundColor: "var(--bg-color)", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <ProductGrid />
      <TechSpecs />
      <Footer />
      <CartDrawer />
    </main>
  );
}
