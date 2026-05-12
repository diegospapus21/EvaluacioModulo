import Navbar from "../components/Navbar";
import CrudPage from "../components/CrudPage";

const yesNo = [{ value: "true", label: "Sí" }, { value: "false", label: "No" }];

const fields = [
  { name: "name",       label: "Nombre",   required: true },
  { name: "lastName",   label: "Apellido", required: true },
  { name: "email",      label: "Correo",   type: "email", required: true },
  { name: "phone",      label: "Teléfono" },
  { name: "hireDate",   label: "Fecha de Contratación", type: "date" },
  { name: "isActive",   label: "Activo",     type: "select", default: "true",  options: yesNo },
  { name: "isVerified", label: "Verificado", type: "select", default: "false", options: yesNo },
];

const display = [
  { key: "name",       label: "Nombre"    },
  { key: "lastName",   label: "Apellido"  },
  { key: "email",      label: "Correo"    },
  { key: "phone",      label: "Teléfono"  },
  { key: "hireDate",   label: "Contratado"},
  { key: "isActive",   label: "Activo"    },
  { key: "isVerified", label: "Verificado"},
];

const TeachersPage = () => (
  <div className="layout">
    <Navbar />
    <main className="main-content">
      <CrudPage title="Profesores" icon="👩‍🏫" entity="teachers" fields={fields} display={display} />
    </main>
  </div>
);

export default TeachersPage;
