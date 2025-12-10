import React from "react";
import Banner from "../components/Banner";
import DreamVacation from "../components/DreamVacation";
import NextTrip from "../components/NextTrip";
import Hotels from "../components/Hotels";
import FeaturedHotels from "../components/FeaturedHotels";

const HomePage = () => {
  return (
    <div>
      <Banner />
      <FeaturedHotels />
      <DreamVacation />
      <NextTrip />
      <Hotels />
    </div>
  );
};

export default HomePage;