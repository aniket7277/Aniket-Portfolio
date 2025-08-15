import { useState, useRef, useEffect } from "react";
import { educationList } from "./educationList";
import school from "../../../assets/img/school.png"

export default function Education() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="projectHeader" id="education">
        <h1>
          <mark>Education</mark>
        </h1>
      </div>
      <div className="education-container">
      {/* Image holder grows only vertically when any accordion is open */}
      <div
        className={`eduImage-holder ${openIndex !== null ? "expanded" : ""}`}
        id="eduImageHolder"
      >
        <img src={school} alt="Education-Image" />
      </div>

      <div className="eduAccordion">
        {educationList.map((edu, index) => {
          const { key, college, title, time, location, content } = edu;
          const isOpen = openIndex === index;

          return (
            <div className="eduAccordion-item" key={key}>
              <button
                className="eduAccordion-button"
                onClick={() => handleToggle(index)}
              >
                <div className="eduAccordion-title">
                  <span>
                    {title}, {college}
                  </span>
                  <span className="eduTime">{time}</span>
                </div>
                <span className="eduAccordion-icon">{isOpen ? "–" : "+"}</span>
              </button>

              <div
                ref={(el) => (contentRefs.current[index] = el)}
                className={`eduAccordion-content ${isOpen ? "open" : ""}`}
                style={{
                  maxHeight: isOpen
                    ? `${contentRefs.current[index]?.scrollHeight}px`
                    : "0px",
                }}
              >
                <p>
                  <span>{content}</span>
                  <span className="eduLocation">{location}</span>
                </p>
                <p></p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </>
  );
}
