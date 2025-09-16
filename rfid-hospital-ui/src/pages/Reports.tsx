import Card from "../ui/Card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// Dummy data
const data = [
  { day: "Mon", patients: 210, equipment: 70, staff: 55 },
  { day: "Tue", patients: 240, equipment: 76, staff: 60 },
  { day: "Wed", patients: 260, equipment: 81, staff: 58 },
  { day: "Thu", patients: 230, equipment: 69, staff: 62 },
  { day: "Fri", patients: 280, equipment: 88, staff: 65 },
  { day: "Sat", patients: 190, equipment: 53, staff: 45 },
  { day: "Sun", patients: 160, equipment: 47, staff: 40 },
];

// Utility: download JSON/CSV as file
function downloadCSV(filename: string, rows: any[]) {
  const replacer = (_: string, value: any) => (value === null ? "" : value);
  const header = Object.keys(rows[0]);
  const csv = [
    header.join(","),
    ...rows.map(row => header.map(field => JSON.stringify(row[field], replacer)).join(",")),
  ].join("\r\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-4">
        <Card
          title="Asset Usage"
          right={
            <button
              onClick={() => downloadCSV("asset-usage.csv", data)}
              className="text-sm px-3 py-1 rounded-md bg-brand-500 text-white hover:bg-brand-600"
            >
              Download CSV
            </button>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="equipment" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Staff Attendance"
          right={
            <button
              onClick={() => downloadCSV("staff-attendance.csv", data)}
              className="text-sm px-3 py-1 rounded-md bg-brand-500 text-white hover:bg-brand-600"
            >
              Download CSV
            </button>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="staff" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Patient Scans"
          right={
            <button
              onClick={() => downloadCSV("patient-scans.csv", data)}
              className="text-sm px-3 py-1 rounded-md bg-brand-500 text-white hover:bg-brand-600"
            >
              Download CSV
            </button>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="patients" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
