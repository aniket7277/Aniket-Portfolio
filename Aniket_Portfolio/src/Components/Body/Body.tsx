import Banner from "./Banner/Banner";
import AutoScrollList from "./Skills/Skills";
import Project from "./Projects/Project";
import Experience from "./Experience/Experience";
import Education from "./Education/Education";
import MobileHeader from "../Header/MobileHeader";
import ContactUs from "./ContactUs/ContacUs";
export default function Body() {
  return (
    <>
      <div className="bodyConatiner">
        <Banner />
        <AutoScrollList />
        <Project />
        <Experience />
        <Education />
        <ContactUs />
      </div>
    </>
  );
}
