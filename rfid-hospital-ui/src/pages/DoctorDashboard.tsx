import Card from "../ui/Card";
import Stat from "../ui/Stat";
import Table from "../ui/Table";

const stats = [
  { label: "My Patients", value: 12, sub: "2 in ICU" },
  { label: "Movements Today", value: 34, sub: "Updated live" },
  { label: "Pending Prescriptions", value: 5, sub: "3 urgent" },
];

const movements = [
  ["P-1001", "Ward 2 → Radiology", "09:15"],
  ["P-1004", "ICU → OT-1", "09:25"],
  ["P-1010", "Ward 3 → Pharmacy", "09:30"],
];

const alerts = [
  ["Critical", "Patient P-1004 requires urgent attention", "Now"],
  ["Info", "New lab results for P-1010", "5 min ago"],
  ["Warning", "Medication stock low for P-1001", "10 min ago"],
];

function SeverityBadge({ level }: { level: string }) {
  const base = "px-2 py-1 text-xs rounded-md font-medium";
  if (level === "Critical")
    return <span className={`${base} bg-red-100 text-red-700`}>{level}</span>;
  if (level === "Warning")
    return <span className={`${base} bg-yellow-100 text-yellow-700`}>{level}</span>;
  return <span className={`${base} bg-blue-100 text-blue-700`}>{level}</span>;
}

export default function DoctorDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Stat key={s.label} label={s.label} value={s.value} sub={s.sub} />
        ))}
      </div>

      {/* Patient Movements */}
      <Card title="Recent Patient Movements">
        <Table columns={["Patient ID", "Movement", "Time"]} rows={movements} />
      </Card>

      {/* Alerts */}
      <Card title="Doctor Alerts">
        <Table
          columns={["Severity", "Message", "Time"]}
          rows={alerts.map((a, i) => [
            <SeverityBadge key={i} level={a[0]} />,
            a[1],
            a[2],
          ])}
        />
      </Card>
    </div>
  );
}
