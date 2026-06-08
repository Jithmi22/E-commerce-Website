import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import FlashSales from "@/components/FlashSales";
import Categories from "@/components/Categories";
import BestSellingProducts from "@/components/BestSellingProducts";
import MusicBanner from "@/components/MusicBanner";
import ExploreProducts from "@/components/ExploreProducts";
import NewArrival from "@/components/NewArrival";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full">
      <Header />
      <Navbar />
      <HeroBanner />
      <FlashSales />
      <Categories />
      <BestSellingProducts />
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Footer />
    </div>
  );
}
