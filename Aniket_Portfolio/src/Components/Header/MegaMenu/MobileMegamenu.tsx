import { Link } from "react-scroll";
import navIcon1 from "../../../assets/img/nav-icon1.svg";
import navIcon2 from "../../../assets/img/nav-icon2.svg";
import navIcon3 from "../../../assets/img/nav-icon3.svg";

export default function MobileMegamenu({ isMobile, toggleMenu }) {
  const menuItems = [
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Experience", to: "experience" },
    { name: "Education", to: "education" },
  ];

  return (
    <>
      <div className="mobileMegamenu">
        <nav className={`navbar ${isMobile ? "mobile" : ""}`}>
          <ul className={`nav-links ${isMobile ? "mobile-menu" : ""}`}>
            {menuItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  onClick={isMobile ? toggleMenu : null}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="socialIcons">
          <span className="navbar-text">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/aniket-kumar-413a89b6">
                <img src={navIcon1} alt="LinkedIn" />
              </a>
              <a href="https://github.com/aniket7277">
                <img src={navIcon2} alt="GitHub" />
              </a>
              <a href="https://www.instagram.com/ak_a_n_i_k_e_t/">
                <img src={navIcon3} alt="Instagram" />
              </a>
            </div>
            <button
              className="vvd"
              onClick={() =>
                (window.location.href = "mailto:aniket22sept98@gmail.com")
              }
            >
              <span>Let's Connect</span>
            </button>
          </span>
        </div>
      </div>
    </>
  );
}
