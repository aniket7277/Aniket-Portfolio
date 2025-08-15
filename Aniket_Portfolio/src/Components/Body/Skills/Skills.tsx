import React, { useEffect, useRef } from "react";
import { skillList } from "./skillList";

export default function AutoScrollList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isUserInteracting = useRef(false);
  const interactionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    let scrollAmount = 0;

    function scrollStep() {
      if (container) {
        scrollAmount += 5; // speed
        if (scrollAmount >= container.scrollWidth / 2) {
          scrollAmount = 0; // reset for infinite loop
        }
        container.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(scrollStep);
    }

    scrollStep();

    // No event listeners needed
    return () => {};
  }, []);

  return (
    <>
    <div className="skillsHeader" id="skills">
        <h1><mark>My Skills</mark></h1>
    </div>
        <div className="scroll-wrapper">
      <div className="scroll-container" ref={containerRef}>
        {[...skillList, ...skillList].map((skills, index) => {
          const { key, title, icon } = skills;
          return (
            <div className="scroll-item" key={`${key}-${index}`} id={title}>
              <div className="icon-container">
                <img src={icon} alt={title} />
              </div>
              <h2>{title}</h2>
            </div>
          );
        })}
      </div>
    </div>
    </>
    
  );
}
