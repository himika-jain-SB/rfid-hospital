import { useState } from "react";
import Card from "../ui/Card";
import Table from "../ui/Table";

type Patient = {
  id: string;
  name: string;
  lastVisit: string;
  status: string;
};

const allPatients: Patient[] = [
  { id: "P-1001", name: "John Doe", lastVisit: "2025-09-01", status: "Admitted" },
  { id: "P-1002", name: "Jane Smith", lastVisit: "2025-08-20", status: "Discharged" },
  { id: "P-1003", name: "David Kumar", lastVisit: "2025-08-10", status: "Routine Checkup" },
  { id: "P-1004", name: "Anita Sharma", lastVisit: "2025-09-03", status: "Admitted" },
  { id: "P-1005", name: "Ravi Patel", lastVisit: "2025-07-15", status: "Routine Checkup" },
];

export default function PatientInfo() {
  const [search, setSearch] = useState("");

  const filtered = allPatients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card title="Patient Information">
        {/* Search bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:outline-none"
          />
        </div>

        {/* Table */}
        <Table
          columns={["Patient ID", "Name", "Last Visit", "Status"]}
          rows={filtered.map((p) => [p.id, p.name, p.lastVisit, p.status])}
        />
      </Card>
    </div>
  );
}
