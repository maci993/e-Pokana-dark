import "./global.css";
import { useState, useEffect } from "react";
import { useScrollReveal } from "./useScrollReveal.js";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Story from "./components/Story/Story.jsx";
import Countdown from "./components/Countdown/Countdown.jsx";
import Details from "./components/Details/Details.jsx";
import Gallery from "./components/Gallery/Gallery.jsx";
import RSVP from "./components/RSVP/RSVP.jsx";
import Footer from "./components/Footer/Footer.jsx";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer.jsx";
// import PhotoUpload from "./pages/PhotoUpload/PhotoUpload.jsx";

function App() {
  // const [showUpload, setShowUpload] = useState(false);

  // useEffect(() => {
  //   const pathname = window.location.pathname;
  //   const hash = window.location.hash;

  //   if (pathname === "/upload" || pathname.includes("upload") || hash.includes("upload")) {
  //     setShowUpload(true);
  //   }
  // }, []);

  useScrollReveal();

  // if (showUpload) {
  //   return <PhotoUpload />;
  // }

  return (
    <>
      <MusicPlayer />
      <Navbar />
      <Hero />
      <Story />
      <Countdown />
      <Details />
      <Gallery />
      <RSVP />
      <Footer />
    </>
  );
}

export default App;