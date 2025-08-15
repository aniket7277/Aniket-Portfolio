import { useEffect, useState } from "react";
import AKHeader from "./Components/Header/AKHeader";
import Banner from "./Components/Body/Banner/Banner";
import Body from "./Components/Body/Body";
import MobileHeader from "./Components/Header/MobileHeader";
import Footer from "./Components/Footer/Footer";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop";

export default function MainScreen() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile ? <MobileHeader /> : <AKHeader />}
      <Body />
      <Footer />
      <ScrollToTop/>
    </>
  );
}
