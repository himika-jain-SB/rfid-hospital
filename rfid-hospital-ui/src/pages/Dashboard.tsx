import Card from "../ui/Card";
import Stat from "../ui/Stat";
import Table from "../ui/Table";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";

const movementData = [
  { name: "08:00", patients: 12, equipment: 4 },
  { name: "10:00", patients: 22, equipment: 7 },
  { name: "12:00", patients: 30, equipment: 10 },
  { name: "14:00", patients: 28, equipment: 6 },
  { name: "16:00", patients: 35, equipment: 8 },
];

const alerts = [
  ["Ventilator-12", "Moved out of ICU", "2 min ago"],
  ["Wheelchair-7", "Left Ward 3", "7 min ago"],
  ["Patient #P-1042", "Entered restricted area", "12 min ago"]
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Patients Tracked" value={342} sub="+12 today" />
        <Stat label="Equipment Active" value={128} sub="18 in maintenance" />
        <Stat label="Staff On Duty" value={96} sub="12 doctors, 38 nurses" />
        <Stat label="Open Alerts" value={5} sub="2 critical" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card title="Movement (today)">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={movementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="patients" />
                <Line type="monotone" dataKey="equipment" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Equipment Usage">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={movementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="equipment" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Latest Alerts">
          <Table columns={["Item", "Event", "Time"]} rows={alerts.map(a => [a[0], a[1], a[2]])} />
        </Card>
      </div>
    </div>
  );
}
