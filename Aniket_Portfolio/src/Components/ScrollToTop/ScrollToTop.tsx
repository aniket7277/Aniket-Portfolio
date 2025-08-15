import React, { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const calculateScrollPercent = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    setScrollPercent(scrolled);
    setIsVisible(scrollTop > 200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", calculateScrollPercent);
    return () => window.removeEventListener("scroll", calculateScrollPercent);
  }, []);

  return (
    <div
      className={`scroll-to-top ${isVisible ? "show" : ""}`}
      onClick={scrollToTop}
    >
      <svg className="progress-ring" width="60" height="60">
        <circle
          className="progress-ring-circle-bg"
          stroke="#333"
          strokeWidth="4"
          fill="transparent"
          r="26"
          cx="30"
          cy="30"
        />
        <circle
          className="progress-ring-circle"
          stroke="#4a2fbd"
          strokeWidth="4"
          fill="transparent"
          r="26"
          cx="30"
          cy="30"
          style={{
            strokeDasharray: `${2 * Math.PI * 26}`,
            strokeDashoffset: `${2 * Math.PI * 26 * (1 - scrollPercent / 100)}`,
          }}
        />
      </svg>
      <span className="arrow-up">↑</span>
    </div>
  );
}
