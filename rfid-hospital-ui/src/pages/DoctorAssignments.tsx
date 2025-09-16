import Card from "../ui/Card";

const mockAssignments = [
  { doctor: "Dr. John Smith", patient: "P-1001 - John Doe", ward: "Ward 2" },
  { doctor: "Dr. Alice Brown", patient: "P-1002 - Mary Jane", ward: "ICU" },
  { doctor: "Dr. Rajesh Kumar", patient: "P-1003 - Amit Sharma", ward: "Ward 3" },
  { doctor: "Dr. Sarah Lee", patient: "P-1004 - Olivia Johnson", ward: "OT-1" },
];

export default function DoctorAssignments() {
  return (
    <div className="space-y-6">
      <Card title="Doctor Assignments">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-700 text-left">
              <th className="p-2 border-b">Doctor</th>
              <th className="p-2 border-b">Patient</th>
              <th className="p-2 border-b">Ward/Room</th>
            </tr>
          </thead>
          <tbody>
            {mockAssignments.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                <td className="p-2 border-b">{row.doctor}</td>
                <td className="p-2 border-b">{row.patient}</td>
                <td className="p-2 border-b">{row.ward}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
