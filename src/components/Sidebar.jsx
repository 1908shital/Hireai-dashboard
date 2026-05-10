import { FaBookmark, FaCog, FaHome } from "react-icons/fa";
import { MdMessage, MdWork } from "react-icons/md";
import { RiUserStarLine } from "react-icons/ri";
import "../App.css";

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>HIREAI</h2>
                <p>CANDIDATES</p>
            </div>

            <hr className="divider" />

            {/* MENU */}
            <div className="menu">
                <div className="menu-item">
                    <div>
                        <FaHome className="icon" />
                        <span>Dashboard</span>
                    </div>
                </div>

                <div className="menu-item">
                    <div>
                        <MdWork className="icon" />
                        <span>Latest Jobs</span>
                    </div>

                    <span className="menu-states">23</span>
                </div>

                <div className="menu-item">
                    <div>
                        <MdWork className="icon" />
                        <span>Applied Jobs</span>
                    </div>
                </div>

                <div className="menu-item">
                    <div>
                        <FaBookmark className="icon" />
                        <span>Saved Jobs</span>
                    </div>
                </div>

                <div className="menu-item">
                    <div>
                        <MdMessage className="icon" />
                        <span>Messages</span>
                    </div>

                    <span className="menu-states">5</span>
                </div>

                <div className="menu-item">
                    <div>
                        <FaCog className="icon" />
                        <span>Settings</span>
                    </div>
                </div>

                <div className="menu-item">
                    <div>
                        <RiUserStarLine className="icon" />
                        <span>Auto Apply</span>
                        
                    </div>

                    <span className="menu-states">ON</span>
                </div>

                <div className="menu-item">
                    <span>Referral & Credits</span>
                </div>

                <div className="menu-item">
                    <span>Resume Tracker</span>
                </div>
            </div>

            {/* PREMIUM */}
            <div className="go-premium">
                <h3>Go Premium</h3>

                <div className="premium-content">
                    <h2>Unlimited applies & AI auto-apply</h2>
                </div>

                <button className="upgraded">Upgrade</button>
            </div>
        </div>
    );
}

export default Sidebar;
