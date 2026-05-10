import { FaSearch } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoChevronDown } from "react-icons/io5";
import { RiVipCrownFill } from "react-icons/ri";
import "../App.css";

function Navbar() {
  return (
    <nav className="hireai">

      <div className="left-section">
        <div className="menu-icon">☰</div>
        <div className="logo">HireAI</div>
      </div>

      <div className="search">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search jobs, companies, skills..."
          />
        </div>
      </div>

      <div className="right-section">

        <div className="credits">
          7 /10 credits
        </div>

        <button className="premium">
          <RiVipCrownFill />
          Premium
        </button>

        <div className="notification">
          <IoMdNotificationsOutline />
        </div>

        <div className="profile">
          SC
        </div>

        <IoChevronDown className="dropdown-icon" />

      </div>

    </nav>
  );
}

export default Navbar;