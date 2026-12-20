import HeroSection from "../components/home/HeroSection";
import Statistics from "../components/home/Statistics";
import CategorySection from "../components/home/CategorySection";
import RegionSection from "../components/home/RegionSection";
import FeaturedStory from "../components/home/FeaturedStory";
import RecordsSection from "../components/home/RecordsSection";
import GalleryPreview from "../components/home/GalleryPreview";
import AboutSection from "../components/home/AboutSection";
import "../styles/Home.css";

const Home = () => {
  return (
    <>
      <HeroSection />
      <Statistics />
      <CategorySection />
      <RegionSection />
        <FeaturedStory />
        <RecordsSection />
        <GalleryPreview />
        <AboutSection />
    </>
  );
};

export default Home;