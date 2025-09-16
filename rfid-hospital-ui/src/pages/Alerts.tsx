import { useState } from "react";
import Card from "../ui/Card";
import Table from "../ui/Table";

const initialAlerts = [
  ["Critical", "Patient P-1042 entered restricted area", "Now"],
  ["Warning", "Ventilator-12 moved out of ICU", "2 min ago"],
  ["Critical", "Unauthorized movement: Staff tag used in Pharmacy", "3 min ago"],
  ["Warning", "Low stock: ICU ventilator masks below threshold", "6 min ago"],
  ["Info", "Wheelchair-7 returned to Ward 3", "8 min ago"],
  ["Critical", "Expired drugs detected in Ward 5 inventory", "12 min ago"],
];

// Severity badge
function SeverityBadge({ level }: { level: string }) {
  const base = "px-2 py-1 text-xs rounded-md font-medium";
  if (level === "Critical")
    return <span className={`${base} bg-red-100 text-red-700`}>{level}</span>;
  if (level === "Warning")
    return <span className={`${base} bg-yellow-100 text-yellow-700`}>{level}</span>;
  return <span className={`${base} bg-blue-100 text-blue-700`}>{level}</span>;
}

export default function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);

  const dismissAlert = (index: number) => {
    setAlerts(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <Card title="Active Alerts & Notifications">
        <Table
          columns={["Severity", "Message", "Time", "Action"]}
          rows={alerts.map((r, i) => [
            <SeverityBadge key={i} level={r[0]} />,
            r[1],
            r[2],
            <button
              key={`btn-${i}`}
              onClick={() => dismissAlert(i)}
              className="px-2 py-1 text-xs rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Dismiss
            </button>,
          ])}
        />
      </Card>
    </div>
  );
}
