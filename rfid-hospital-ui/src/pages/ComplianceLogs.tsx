import Card from "../ui/Card";
import Table from "../ui/Table";

const complianceLogs = [
  ["Dr. Sharma", "Pharmacy", "Access Granted", "Reader-02", "2025-09-05 09:15"],
  ["Nurse Priya", "ICU Ward", "Access Denied (Unauthorized)", "Reader-04", "2025-09-05 09:20"],
  ["Technician Arjun", "MRI Room", "Access Granted", "Reader-06", "2025-09-05 09:30"],
  ["Patient P-1042", "Radiology", "Access Granted", "Reader-07", "2025-09-05 09:40"],
  ["Dr. Khan", "OT-2", "Access Granted", "Reader-05", "2025-09-05 09:50"],
  ["Nurse Riya", "Pharmacy", "Access Denied (Unauthorized)", "Reader-02", "2025-09-05 09:55"],
];

export default function ComplianceLogs() {
  return (
    <div className="space-y-4">
      <Card title="Compliance & Audit Logs">
        <Table
          columns={["User/Tag", "Resource Accessed", "Result", "Reader", "Timestamp"]}
          rows={complianceLogs}
        />
      </Card>
    </div>
  );
}
