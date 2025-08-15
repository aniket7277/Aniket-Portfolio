import { useState, useEffect } from "react";
import PropTypes from "prop-types";

Hamburger.propTypes = {
  toggled: PropTypes.bool.isRequired,
  toggle: PropTypes.func.isRequired,
};
function Hamburger ({ toggled, toggle }) {
  const [menuState, setMenuState] = useState('closed');

  useEffect(() => {
    // Sync local state with parent when toggled changes externally
    if (!toggled) setMenuState('closed');
    if (toggled) setMenuState('open');
  }, [toggled]);

  const handleClick = () => {
    if (menuState === 'closed') {
      setMenuState('z');
      setTimeout(() => {
        setMenuState('open');
        toggle(true); // Notify parent after Z animation
      }, 300);
    } else {
      setMenuState('closed');
      toggle(false); // Notify parent immediately
    }
  };

    return(
        <>
    <button className="HamburgerMenu" onClick={handleClick}>
      <svg
        data-testid="HamburgerMenuIconClosed"
        width="100%"
        height="100%"
        viewBox="0 0 23 21"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#FFFFFF" strokeWidth="2">
          <path
            d="M0,0.5 L23,0.5"
            className={`hamburger-top ${menuState}`}
          />
          <path
            d="M0,9.5 L23,9.5"
            className={`hamburger-middle ${menuState}`}
          />
          <path
            d="M23,18.5 L0,18.5"
            className={`hamburger-bottom ${menuState}`}
          />
        </g>
      </svg>
    </button>

        </>
    )
}
export default Hamburger