import { useState } from "react";
import Logo from "../Header/Logo/Logo";
import Hamburger from "./Hamburger/Hamburger";
import MobileMegamenu from "../Header/MegaMenu/MobileMegamenu";

export default function MobileHeader() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <div className="mobileHeader">
        <Hamburger toggled={isOpen} toggle={setOpen} />
        <Logo />
      </div>
      {isOpen && (
        <MobileMegamenu isMobile={true} toggleMenu={() => setOpen(false)} />
      )}
    </>
  );
}
