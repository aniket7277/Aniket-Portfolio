import { Link } from 'react-scroll';
import navIcon1 from '../../../assets/img/nav-icon1.svg';
import navIcon2 from '../../../assets/img/nav-icon2.svg';
import navIcon3 from '../../../assets/img/nav-icon3.svg';
export default function Megamenu() {
  return (
    <>
      <div className="megamenu">
        <nav className="nav-links">
          <Link to="skills" smooth={true} duration={500} offset={-70}>
            Skills
          </Link>
          <Link to="projects" smooth={true} duration={500} offset={-70}>
            Projects
          </Link>
          <Link to="experience" smooth={true} duration={500} offset={-70}>
            Experience
          </Link>
          <Link to="education" smooth={true} duration={500} offset={-70}>
            Education
          </Link>
        </nav>
      </div>
      <div className='socialIcons'>
        <span className="navbar-text">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/aniket-kumar-413a89b6"><img src={navIcon1} alt="LinkedIn" /></a>
              <a href="https://github.com/aniket7277"><img src={navIcon2} alt="GitHub" /></a>
              <a href="https://www.instagram.com/ak_a_n_i_k_e_t/"><img src={navIcon3} alt="Instagram" /></a>
            </div>
            <button className="vvd" onClick={() => window.location.href = 'mailto:aniket22sept98@gmail.com'}><span>Let's Connect</span></button>
          </span>
      </div>
    </>
  );
}
