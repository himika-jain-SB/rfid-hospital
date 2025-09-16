import Card from "../ui/Card";
import Table from "../ui/Table";

const stock = [
  ["Paracetamol 500mg", "120", "2025-02-10", "OK"],
  ["Amoxicillin 250mg", "50", "2024-09-30", "Expiring Soon"],
  ["Insulin Vials", "0", "2025-01-01", "Out of Stock"],
  ["Cough Syrup", "40", "2023-12-15", "Expired"],
];

const batchHistory = [
  ["BATCH-101", "Paracetamol 500mg", "2024-05-10", "Supplier A", "OK"],
  ["BATCH-102", "Amoxicillin 250mg", "2024-01-18", "Supplier B", "Expiring Soon"],
  ["BATCH-103", "Insulin Vials", "2023-11-20", "Supplier C", "Used Up"],
];

// Badge component for statuses
function StatusBadge({ status }: { status: string }) {
  const base = "px-2 py-1 text-xs rounded-md font-medium";
  if (status === "OK")
    return <span className={`${base} bg-green-100 text-green-700`}>{status}</span>;
  if (status === "Expiring Soon")
    return <span className={`${base} bg-yellow-100 text-yellow-700`}>{status}</span>;
  if (status === "Expired")
    return <span className={`${base} bg-red-100 text-red-700`}>{status}</span>;
  if (status === "Out of Stock" || status === "Used Up")
    return <span className={`${base} bg-gray-200 text-gray-700`}>{status}</span>;
  return <span className={`${base} bg-slate-100 text-slate-600`}>{status}</span>;
}

export default function PharmacyInventory() {
  return (
    <div className="space-y-6">
      {/* Current Stock */}
      <Card title="Medicine Stock">
        <Table
          columns={["Medicine", "Quantity", "Expiry Date", "Status"]}
          rows={stock.map((row) => [
            row[0],
            row[1],
            row[2],
            <StatusBadge status={row[3]} />,
          ])}
        />
      </Card>

      {/* Batch History */}
      <Card title="Batch History">
        <Table
          columns={["Batch No", "Medicine", "Received Date", "Supplier", "Status"]}
          rows={batchHistory.map((row) => [
            row[0],
            row[1],
            row[2],
            row[3],
            <StatusBadge status={row[4]} />,
          ])}
        />
      </Card>
    </div>
  );
}
