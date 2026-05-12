import Navbar from "../components/Navbar";
import CrudPage from "../components/CrudPage";

const fields = [
  { name: "subjectName", label: "Nombre de la Materia", required: true },
  { name: "teacher_id",  label: "ID del Profesor",      required: true, placeholder: "Ej: 1" },
  {
    name: "isAvailable", label: "Disponible", type: "select", default: "true",
    options: [{ value: "true", label: "Sí" }, { value: "false", label: "No" }],
  },
];

const display = [
  { key: "subjectName", label: "Materia"     },
  { key: "teacher_id",  label: "Profesor ID" },
  { key: "isAvailable", label: "Disponible"  },
];

const SubjectsPage = () => (
  <div className="layout">
    <Navbar />
    <main className="main-content">
      <CrudPage title="Materias" icon="📚" entity="subjects" fields={fields} display={display} />
    </main>
  </div>
);

export default SubjectsPage;
