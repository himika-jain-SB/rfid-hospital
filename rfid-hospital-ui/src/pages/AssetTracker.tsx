import { useEffect, useState } from "react";
import Card from "../ui/Card";

// Equipment type
type Equipment = {
  id: string;
  name: string;
  type: string;
  x: number; // 0–100 (% position on map)
  y: number; // 0–100 (% position on map)
};

const initialEquipments: Equipment[] = [
  { id: "E-01", name: "Ventilator-12", type: "Ventilator", x: 20, y: 30 },
  { id: "E-02", name: "Wheelchair-7", type: "Wheelchair", x: 55, y: 70 },
  { id: "E-03", name: "ECG-04", type: "ECG", x: 75, y: 40 },
  { id: "E-04", name: "InfusionPump-2", type: "Pump", x: 40, y: 60 },
];

export default function AssetTracker() {
  const [equipments, setEquipments] = useState(initialEquipments);

  // Simulate live updates (move icons randomly every 5s)
  useEffect(() => {
    const interval = setInterval(() => {
      setEquipments((prev) =>
        prev.map((e) => ({
          ...e,
          x: Math.max(5, Math.min(95, e.x + (Math.random() * 10 - 5))),
          y: Math.max(5, Math.min(95, e.y + (Math.random() * 10 - 5))),
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <Card title="Asset Tracker - Live Map">
        <div className="relative w-full h-[500px] bg-slate-100 border border-slate-200 rounded-xl2 overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />

          {/* Equipment markers */}
          {equipments.map((e) => (
            <div
              key={e.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${e.x}%`, top: `${e.y}%` }}
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-brand-500 shadow-soft animate-pulse" />
                <span className="text-xs mt-1 bg-white px-2 py-0.5 rounded shadow">
                  {e.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
