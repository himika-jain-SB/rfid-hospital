import Card from "../ui/Card";
import Table from "../ui/Table";

const rows = [
  ["Ventilator-12", "ICU", "Operational", "A1:B2:C3", "1 min ago"],
  ["ECG-07", "ER", "In Use", "C9:D0:E1", "3 min ago"],
  ["Wheelchair-21", "Ward 3", "Idle", "AA:BB:CC", "5 min ago"],
  ["InfusionPump-04", "OT-2", "In Use", "12:34:56", "8 min ago"],
];

export default function EquipmentTracking() {
  return (
    <div className="space-y-4">
      <Card title="Equipment">
        <Table columns={["Asset", "Location", "Status", "RFID", "Last Seen"]} rows={rows} />
      </Card>
    </div>
  );
}
