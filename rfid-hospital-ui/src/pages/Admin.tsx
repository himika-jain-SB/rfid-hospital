import Card from "../ui/Card";
import Table from "../ui/Table";

const rows = [
  ["admin@hospital.com", "Admin", "Active"],
  ["nurse@hospital.com", "Nurse", "Active"],
  ["tech@hospital.com", "Technician", "Disabled"],
];

export default function Admin() {
  return (
    <div className="space-y-4">
      <Card title="Users">
        <Table columns={["Email", "Role", "Status"]} rows={rows} />
      </Card>
    </div>
  );
}
