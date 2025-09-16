import Card from "../ui/Card";
import Table from "../ui/Table";

const rows = [
  ["Dr. Sharma", "OT-1", "Surgery", "STAFF-01", "5 min ago"],
  ["Nurse Priya", "Ward 2", "Rounds", "STAFF-19", "2 min ago"],
  ["Technician Arjun", "Radiology", "MRI", "STAFF-33", "7 min ago"],
];

export default function StaffMovement() {
  return (
    <div className="space-y-4">
      <Card title="Staff">
        <Table columns={["Name", "Location", "Activity", "Tag", "Last Seen"]} rows={rows} />
      </Card>
    </div>
  );
}
