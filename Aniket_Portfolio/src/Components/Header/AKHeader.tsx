import React, { useEffect, useRef } from "react";
import Logo from "./Logo/Logo";
import Megamenu from "./MegaMenu/Megamenu";

export default function AKHeader() {
    const headerRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(window.scrollY);

    useEffect(() => {
        function onScroll() {
            const header = headerRef.current;
            if (!header) return;
            const currentScrollY = window.scrollY;

            if (currentScrollY <= 0) {
                // Always show at the very top
                header.style.opacity = "1";
                header.style.transform = "translateY(0)";
                header.style.backgroundColor="transparent";
                header.style.padding="2rem"
            } else if (currentScrollY > lastScrollY.current) {
                // Scrolling down, hide header
                header.style.opacity = "0";
                header.style.transform = "translateY(-40px)";
            } else {
                // Scrolling up, show header
                header.style.opacity = "1";
                header.style.transform = "translateY(0)";
                header.style.backgroundColor="#313030"
                header.style.padding="0.2rem"
            }
            lastScrollY.current = currentScrollY;
        }
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="header" ref={headerRef}>
            <Logo />
            <Megamenu />
        </div>
    );
}