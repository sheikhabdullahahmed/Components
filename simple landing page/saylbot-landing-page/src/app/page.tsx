import Brands from "@/components/Brands";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import UseCases from "@/components/UseCases";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Brands />
      <Features />
      <Faq />
      <UseCases />
      <Footer />
    </main>
  );
}
