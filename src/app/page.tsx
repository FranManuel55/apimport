import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import SocialProof from "@/components/SocialProof";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Products />
      <SocialProof />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
