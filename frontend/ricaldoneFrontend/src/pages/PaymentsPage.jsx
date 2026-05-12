import Navbar from "../components/Navbar";
import CrudPage from "../components/CrudPage";

const fields = [
  { name: "student_id",      label: "ID Estudiante",      required: true, placeholder: "Ej: 1" },
  { name: "amount",          label: "Monto ($)",          required: true, type: "number" },
  { name: "paymentDate",     label: "Fecha de Pago",      type: "date" },
  { name: "referenceNumber", label: "Número de Referencia" },
  {
    name: "method", label: "Método de Pago", type: "select", default: "efectivo",
    options: [
      { value: "efectivo",      label: "Efectivo"      },
      { value: "transferencia", label: "Transferencia" },
      { value: "tarjeta",       label: "Tarjeta"       },
    ],
  },
  {
    name: "status", label: "Estado", type: "select", default: "pendiente",
    options: [
      { value: "pendiente",  label: "Pendiente"  },
      { value: "pagado",     label: "Pagado"     },
      { value: "cancelado",  label: "Cancelado"  },
    ],
  },
];

const display = [
  { key: "student_id",      label: "Estudiante ID" },
  { key: "amount",          label: "Monto"         },
  { key: "paymentDate",     label: "Fecha"         },
  { key: "method",          label: "Método"        },
  { key: "status",          label: "Estado"        },
  { key: "referenceNumber", label: "Referencia"    },
];

const PaymentsPage = () => (
  <div className="layout">
    <Navbar />
    <main className="main-content">
      <CrudPage title="Pagos de Matrícula" icon="💳" entity="payments" fields={fields} display={display} />
    </main>
  </div>
);

export default PaymentsPage;
