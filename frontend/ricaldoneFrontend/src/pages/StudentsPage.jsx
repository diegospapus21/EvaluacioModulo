import Navbar from "../components/Navbar";
import CrudPage from "../components/CrudPage";

const yesNo = [{ value: "true", label: "Sí" }, { value: "false", label: "No" }];

const fields = [
  { name: "name",       label: "Nombre",             required: true },
  { name: "lastName",   label: "Apellido",            required: true },
  { name: "email",      label: "Correo",  type: "email", required: true },
  { name: "carnet",     label: "Carnet",  placeholder: "2024-001" },
  { name: "phone",      label: "Teléfono" },
  { name: "birthdate",  label: "Fecha de Nacimiento", type: "date" },
  { name: "isVerified", label: "Verificado", type: "select", default: "false", options: yesNo },
];

const display = [
  { key: "name",       label: "Nombre"    },
  { key: "lastName",   label: "Apellido"  },
  { key: "email",      label: "Correo"    },
  { key: "carnet",     label: "Carnet"    },
  { key: "phone",      label: "Teléfono"  },
  { key: "isVerified", label: "Verificado"},
];

const StudentsPage = () => (
  <div className="layout">
    <Navbar />
    <main className="main-content">
      <CrudPage title="Estudiantes" icon="👨‍🎓" entity="students" fields={fields} display={display} />
    </main>
  </div>
);

export default StudentsPage;
