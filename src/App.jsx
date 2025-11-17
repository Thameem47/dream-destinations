import React from "react";
import Header from "./components/header.jsx";
import AboutMyTravelDreams from "./components/aboutmytraveldreams.jsx";
import DestinationList from "./components/destinationlist.jsx";
import TravelGoals from "./components/travelgoals.jsx";

function App() {
  return (
    <div className="app">
      <Header />
      <AboutMyTravelDreams />
      <DestinationList />
      <TravelGoals />
    </div>
  );
}

export default App; 