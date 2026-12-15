import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import LatestLog from "@/components/LatestLog";
import HowItWorks from "@/components/HowItWorks";
import FounderNote from "@/components/FounderNote";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LatestLog />
      <Products />
      <HowItWorks />
      <FounderNote />
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </main>
  );
}
