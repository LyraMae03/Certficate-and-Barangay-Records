import "./App.css";
import { FaUser, FaBriefcase, FaHome, FaSearch, FaFilter, FaSignOutAlt } from "react-icons/fa";

export default function Home({ onNavigate }) {
  return (
    <div className="page-bg">

      {/* TOP BAR */}
        <div className="topbar">
        <div className="logo">
            <div className="logo-icon">K</div>
            <div className="logo-text">Kalusugan</div>
        </div>

        <div className="logout" onClick={() => onNavigate("login")}>
            Log out <FaSignOutAlt />
        </div>
        </div>



      {/* CONTENT */}
      <div className="page">

        <h2 className="section-title">Quick Action</h2>

        <div className="quick-actions">
          <QuickButton icon={<FaUser />} text="Resident" onClick={() => onNavigate("personal")} />
          <QuickButton icon={<FaBriefcase />} text="Business" onClick={() => onNavigate("business")} />
          <QuickButton icon={<FaHome />} text="RBI" onClick={() => onNavigate("rbi")} />
        </div>

        <div className="card">

          <div className="toolbar">
            <div className="search-box">
              <FaSearch />
              <input placeholder="Search By Name..." />
            </div>

            <button className="filter-btn">
              Filter <FaFilter />
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Type</th>
                <th>Date Issued</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Jerald Danias</td>
                <td>San Nicolas Street</td>
                <td>Indigency</td>
                <td>01-05-2026</td>
              </tr>
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}

/* BUTTON */
function QuickButton({ icon, text, onClick }) {
  return (
    <div className="quick-btn" onClick={onClick}>
      <div className="quick-icon">{icon}</div>
      <span>{text}</span>
    </div>
  );
}
