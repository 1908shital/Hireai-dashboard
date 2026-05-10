import ApplicationPipeline from "./components/ApplicationPipeline";
import CreditsCard from "./components/CreditsCard";
import DashboardCards from "./components/DashboardCard";
import HeroSection from "./components/HeroSection";
import JobActivity from "./components/JobActivity";
import JobCard from "./components/JobCard";
import LatestjobCard from "./components/LatestjobCard";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileCard";
import RecentActivity from "./components/RecentActivity";
import Sidebar from "./components/Sidebar";

function App() {
    return (
        <div className="App">
            <Sidebar />
            <div className="right-plannel">
                <Navbar />
                <HeroSection />
                <LatestjobCard />
                <JobCard />
                <ProfileCard />
                <JobActivity />
                <ApplicationPipeline />
                <CreditsCard />
                <DashboardCards />
                <RecentActivity />
            </div>
        </div>
    );
}

export default App;
