import { useState } from "react";
import Card from "../ui/Card";
import Table from "../ui/Table";

// Mock attendance with check-in & check-out
const mockAttendance = [
  { id: "D-1001", name: "Dr. John Doe", date: "2025-09-01", checkIn: "09:00", checkOut: "17:00", status: "Present" },
  { id: "D-1002", name: "Dr. Alice Smith", date: "2025-09-01", checkIn: "—", checkOut: "—", status: "Absent" },
  { id: "N-2001", name: "Nurse James", date: "2025-09-01", checkIn: "08:45", checkOut: "16:30", status: "Present" },
  { id: "D-1001", name: "Dr. John Doe", date: "2025-08-31", checkIn: "09:05", checkOut: "17:15", status: "Present" },
  { id: "D-1002", name: "Dr. Alice Smith", date: "2025-08-31", checkIn: "09:10", checkOut: "16:50", status: "Present" },
  { id: "N-2001", name: "Nurse James", date: "2025-08-31", checkIn: "08:55", checkOut: "16:45", status: "Present" },
];

export default function StaffAttendance() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Filter logic
  const filtered = mockAttendance.filter((a) => {
    const matchesMonth = selectedMonth ? a.date.startsWith(selectedMonth) : true;
    const matchesDate = selectedDate ? a.date === selectedDate : true;
    return matchesMonth && matchesDate;
  });

  // Download as CSV
  const handleDownload = () => {
    const header = "ID,Name,Date,Check-In,Check-Out,Status\n";
    const rows = filtered
      .map((a) => `${a.id},${a.name},${a.date},${a.checkIn},${a.checkOut},${a.status}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "staff-attendance.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <Card
        title="Staff Attendance"
        right={
          <div className="flex gap-3">
            {/* Month Filter → Month Picker */}
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            />

            {/* Date Filter → Full Calendar */}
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
          columns={["Staff ID", "Name", "Date", "Check-In", "Check-Out", "Status"]}
          rows={filtered.map((a) => [a.id, a.name, a.date, a.checkIn, a.checkOut, a.status])}
        />
      </Card>
    </div>
  );
}
