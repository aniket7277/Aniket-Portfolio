import React, { useState, useEffect } from "react";
import Aniket from "../../../assets/img/Aniket.jpeg";
import shake from "../../../assets/img/sake.gif"

export default function () {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const toRotate = ["Software", "Frontend"];
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const period = 1000;
  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);
    return () => {
      clearInterval(ticker);
    };
  }, [text]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta((prevDelta) => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(500);
    }
  };

  return (
    <>
      <div className="bannerContainer">
        <div className="bannerContent">
          <div className="bannerLeft">
            <span className="tagline">Welcome to my Portfolio</span>
            <h1>
              {`Hi `}
              <img src={shake} alt="" style={{ width: "50px" }} />
              {`I'm Aniket `}<br />
              <span className="wrap">{text}</span>Developer
            </h1>
            <p>
              A competent and result-oriented professional with 3 years of UI
              experience having strong exposure in HTML&CSS, JavaScript, Reacts.
              and tailored solutions to meet ever-changing business requirements
              within diverse industries.
            </p>
            <div className="leftBannerbuttonContainer">
                  <button onClick={() => window.location.href = 'mailto:aniket22sept98@gmail.com'}>
                    Let's connect <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="25" height="25" fill="currentColor"><path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8zm15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5H4.5z"></path></svg>
                  </button>
                  <a href= '#' target="_blank">
                  <button >
                    Resume <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="25" height="25" fill="currentColor"><path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8zm15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.5 4.5a.5.5 0 0 0-1 0v5.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V4.5z"></path></svg>
                  </button></a>
                  </div>
          </div>
          <div className="bannerRight">
            <img src={Aniket} alt="Aniket" />
          </div>
        </div>
      </div>
    </>
  );
}
