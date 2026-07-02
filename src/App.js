import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrendingPlants from "./sections/TrendingPlants";
import TopSelling from "./sections/TopSelling";
import CustomerReviews from "./sections/CustomerReviews";
import O2Plants from "./sections/O2plants";
import Footer from "./components/Footer";
import o2plant from './assets/images/image.png';

function App() {
  return (
    <div className="bg-[#132315] text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <Navbar />
        <Hero />
        <TrendingPlants />
        <TopSelling />
        <CustomerReviews />
         <img
                    src={o2plant}
                    alt={'o2'}
                    className="m-[auto] h-[166px] object-cover"
                  />
        <O2Plants />
        <Footer />
      </div>
    </div>
  );
}

export default App;