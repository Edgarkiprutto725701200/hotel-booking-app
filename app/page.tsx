import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import FeaturedDeals from "@/components/FeaturedDeals";
import Destinations from "@/components/Destinations";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import AppDownload from "@/components/AppDownload";
import WhyChooseUs from "@/components/WhyChooseUs";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <FeaturedDeals />
      <Destinations />
      <HowItWorks />
      <Testimonials />
      <WhyChooseUs />
      <AppDownload />
      <Newsletter />
      <Footer />
    </main>
  );
}