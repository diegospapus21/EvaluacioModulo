import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Navbar from "../components/Navbar";

const cards = [
  { to: "/students",    icon: "👨‍🎓", label: "Estudiantes",   entity: "students",    color: "blue"   },
  { to: "/teachers",    icon: "👩‍🏫", label: "Profesores",    entity: "teachers",    color: "green"  },
  { to: "/specialties", icon: "🎓",  label: "Especialidades", entity: "specialties", color: "purple" },
  { to: "/subjects",    icon: "📚",  label: "Materias",       entity: "subjects",    color: "orange" },
  { to: "/payments",    icon: "💳",  label: "Pagos",          entity: "payments",    color: "teal"   },
];

const DashboardPage = () => {
  const { user, data } = useApp();
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1>Bienvenido 👋</h1>
            <p className="page-subtitle">Sesión iniciada como: {user?.email}</p>
          </div>
        </div>
        <div className="stats-grid">
          {cards.map(c => (
            <Link to={c.to} key={c.to} className={`stat-card ${c.color}`} style={{ textDecoration: "none" }}>
              <div className="stat-icon">{c.icon}</div>
              <div className="stat-info">
                <span className="stat-number">{(data[c.entity] || []).length}</span>
                <span className="stat-label">{c.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
