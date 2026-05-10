import { IoDocumentText, IoFlash } from "react-icons/io5";
import "./HeroSection.css";

function HeroSection() {
    return (
        <div className="hero-section">
            <div className="hero-left">
                <div className="status">
                    <span className="status-dot"></span>
                    AI MATCHING ACTIVE
                </div>

                <h1>Good Morning, Shishir</h1>

                <p className="hero-text">
                    <span className="highlight">
                        124 new jobs are matching your profile today.
                    </span>
                </p>

                <div className="hero-buttons">
                    <button className="apply-btn">
                        <IoFlash size={20} />
                        Quick Apply
                    </button>

                    <button className="resume-btn">
                        <IoDocumentText size={20} />
                        Update Resume
                    </button>
                </div>
            </div>

            <div className="hero-right">
                <span className="momentum-label">TODAY'S MOMENTUM</span>
                <h2 className="momentum-value">+18%</h2>
                <p className="momentum-desc">profile views vs yesterday</p>
            </div>
        </div>
    );
}
export default HeroSection;
