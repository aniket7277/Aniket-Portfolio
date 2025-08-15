import Logo from "../Header/Logo/Logo";
import navIcon1 from "../../assets/img/nav-icon1.svg";
import navIcon2 from "../../assets/img/nav-icon2.svg";
import navIcon3 from "../../assets/img/nav-icon3.svg";
export default function Footer() {
  return (
    <>
      <div className="upperFooterwrapper">
        <div className="upperFooter">
          <svg
            viewBox="0 0 2880 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="footerGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="-5.91%" stopColor="rgba(170, 54, 124, 0.5)" />
                <stop offset="111.58%" stopColor="rgba(74, 47, 189, 0.5)" />
              </linearGradient>
            </defs>
            <path
              d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z"
              fill="url(#footerGradient)"
            ></path>
          </svg>
        </div>
      </div>
      <footer className="footer">
        <div className="innerFooter">
          <Logo />
          <div className="rightSection">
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
        </div>
        <div className="disclaimer">
          <span>© 2024. All Right Reserved to Aniket Kumar</span>
        </div>
      </footer>
    </>
  );
}
