import "./ApplicationPipeline.css";

const applications = [
    {
        id: 1,
        logo: "S",
        role: "Sr. Frontend Engineer",
        company: "Stripe",
        date: "12 Apr",
        track: "Engineering · Senior Track",
        stage: "System Design",
        step: "4/6",
        status: "Active",
        progress: 100,
        color: "#6366f1",
        backgroundColor: "grey",
    },
    {
        id: 2,
        logo: "R",
        role: "Full-Stack Developer",
        company: "Razorpay",
        date: "10 Apr",
        track: "Standard Engineering",
        stage: "HR Screen",
        step: "2/5",
        status: "Active",
        progress: 60,
        color: "#0ea5e9",
    },
    {
        id: 3,
        logo: "L",
        role: "Product Designer",
        company: "Linear",
        date: "08 Apr",
        track: "Design Hiring Loop",
        stage: "Offer",
        step: "5/5",
        status: "Offered",
        progress: 100,
        color: "#a855f7",
    },
    {
        id: 4,
        logo: "Z",
        role: "Backend Engineer",
        company: "Zomato",
        date: "05 Apr",
        track: "Backend Track",
        stage: "Online Test",
        step: "2/3",
        status: "Rejected",
        progress: 100,
        color: "#ef4444",
    },
];

const ApplicationPipeline = () => {
    return (
        <div className="pipeline-wrapper">
            <div className="main-pipeline-card">
                <div className="pipeline-header">
                    <div className="header-info">
                        <h2>Application Pipeline</h2>
                        <p>
                            Each company runs its own hiring pipeline — track
                            where you stand in every one
                        </p>
                    </div>
                    <div className="filter-tabs">
                        <button className="tab active">All</button>
                        <button className="tab">Active</button>
                        <button className="tab">On Hold</button>
                        <button className="tab">Rejected</button>
                        <button className="tab">Offered</button>
                    </div>
                </div>

                <div className="application-list">
                    {applications.map((app) => (
                        <div key={app.id} className="app-row-card">
                            <div className="app-main-content">
                                <div className="app-left">
                                    <div
                                        className="app-logo"
                                        style={{ backgroundColor: app.color }}
                                    >
                                        {app.logo}
                                    </div>
                                    <div className="app-info">
                                        <h3>{app.role}</h3>
                                        <p>
                                            {app.company} · Applied {app.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="app-middle">
                                    <p className="track-name">{app.track}</p>
                                    <p className="stage-name">
                                        <strong>{app.stage}</strong> ·{" "}
                                        {app.step}
                                    </p>
                                </div>

                                <div className="app-right">
                                    <span
                                        className={`status-badge ${app.status.toLowerCase()}`}
                                    >
                                        {app.status}
                                    </span>
                                    <span className="arrow">›</span>
                                </div>
                            </div>

                            <div className="app-progress-line-container">
                                <div
                                    className="app-progress-line"
                                    style={{
                                        width: `${app.progress}%`,
                                        backgroundColor: app.color,
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ApplicationPipeline;
