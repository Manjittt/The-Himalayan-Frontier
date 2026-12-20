import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import FrontierRegions from "../pages/FrontierRegions";
import RegionDetails from "../pages/RegionDetails";
import Records from "../pages/Records";
import History from "../pages/History";
import Expeditions from "../pages/Expeditions";
import Geography from "../pages/Geography";
import PeopleCulture from "../pages/PeopleCulture";
import Stories from "../pages/Stories";
import Gallery from "../pages/Gallery";
import CurrentAffairs from "../pages/CurrentAffairs";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/history" element={<History />} />
      <Route path="/expeditions" element={<Expeditions />} />
      <Route path="/geography" element={<Geography />} />
      <Route path="/people-culture" element={<PeopleCulture />} />
      <Route path="/stories" element={<Stories />} />
      <Route path="/current-affairs" element={<CurrentAffairs />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/records" element={<Records />} />
      <Route path="/regions" element={<FrontierRegions />} />
      <Route path="/regions/:regionId" element={<RegionDetails />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;