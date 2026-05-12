import Navbar from "../components/Navbar";
import CrudPage from "../components/CrudPage";

const fields = [
  { name: "specialtyName", label: "Nombre de la Especialidad", required: true },
  {
    name: "isAvailable", label: "Disponible", type: "select", default: "true",
    options: [{ value: "true", label: "Sí" }, { value: "false", label: "No" }],
  },
];

const display = [
  { key: "specialtyName", label: "Especialidad"  },
  { key: "isAvailable",   label: "Disponible" },
];

const SpecialtiesPage = () => (
  <div className="layout">
    <Navbar />
    <main className="main-content">
      <CrudPage title="Especialidades" icon="🎓" entity="specialties" fields={fields} display={display} />
    </main>
  </div>
);

export default SpecialtiesPage;
