import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import ImageGallerySection from "@/components/ImageGallerySection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <ImageGallerySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
