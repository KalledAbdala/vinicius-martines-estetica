import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import GallerySection from "./components/GallerySection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  useReveal();
  return <div className="site-shell"><Header /><main><Hero /><ServicesSection /><AboutSection /><GallerySection /><TestimonialsSection /><ContactSection /></main><Footer /></div>;
}
