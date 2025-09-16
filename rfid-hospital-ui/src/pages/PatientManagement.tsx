import { useState } from "react";
import Card from "../ui/Card";
import Table from "../ui/Table";

// Admission logs
const admissions = [
  { id: "P-1001", department: "Emergency", doctor: "Dr. Sharma", checkIn: "08:45", checkOut: "—", date: "2025-09-05" },
  { id: "P-1004", department: "ICU", doctor: "Dr. Khan", checkIn: "09:00", checkOut: "—", date: "2025-09-05" },
  { id: "P-1007", department: "Ward 3", doctor: "Dr. Iyer", checkIn: "09:10", checkOut: "—", date: "2025-09-05" },
  { id: "P-1010", department: "Radiology", doctor: "Dr. Verma", checkIn: "10:20", checkOut: "—", date: "2025-08-31" },
  { id: "P-1012", department: "Ward 2", doctor: "Dr. Mehta", checkIn: "11:00", checkOut: "—", date: "2025-08-30" },
];

// Movement history
const movements = [
  ["P-1001", "ICU → Radiology", "09:30"],
  ["P-1004", "ER → ICU", "09:35"],
  ["P-1007", "Ward 3 → Pharmacy", "09:40"],
];

export default function PatientManagement() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Filter logic
  const filtered = admissions.filter((a) => {
    const matchesMonth = selectedMonth ? a.date.startsWith(selectedMonth) : true;
    const matchesDate = selectedDate ? a.date === selectedDate : true;
    return matchesMonth && matchesDate;
  });

  // Download CSV
  const handleDownload = () => {
    const header = "Patient ID,Department,Doctor,Check-In,Check-Out,Date\n";
    const rows = filtered
      .map((a) => `${a.id},${a.department},${a.doctor},${a.checkIn},${a.checkOut},${a.date}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "patient-admissions.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Admission Logs with Filters + Download */}
      <Card
        title="Admission Logs"
        right={
          <div className="flex gap-3">
            {/* Month Filter */}
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            />

            {/* Date Filter */}
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            />

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="px-4 py-1 bg-brand-600 text-white rounded-lg text-sm hover:bg-brand-700"
            >
              Download
            </button>
          </div>
        }
      >
        <Table
          columns={["Patient ID", "Department", "Admitting Doctor", "Check-In", "Check-Out", "Date"]}
          rows={filtered.map((a) => [a.id, a.department, a.doctor, a.checkIn, a.checkOut, a.date])}
        />
      </Card>

      {/* Movement History */}
      <Card title="Movement History">
        <Table columns={["Patient ID", "Movement", "Time"]} rows={movements} />
      </Card>
    </div>
  );
}
