import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../ui/Card";
import floorMap from "../assets/hospitalplan.jpg";

const samplePatients = [
  { id: "P-1001", name: "John Doe", status: "Stable", room: "ICU-1", x: 30, y: 40 },
  { id: "P-1002", name: "Jane Smith", status: "Critical", room: "Ward-2", x: 65, y: 20 },
  { id: "P-1003", name: "David Kumar", status: "Observation", room: "Ward-3", x: 50, y: 70 },
];

export default function FloorPlan() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Card title="Hospital Floor Plan">
        <div className="relative w-full h-[500px] border rounded-lg overflow-hidden">
          <img src={floorMap} alt="Hospital Floor Plan" className="w-full h-full object-contain" />

          {/* Patient dots */}
          {samplePatients.map((p) => (
            <button
              key={p.id}
              onClick={() => navigate(`/doctor-dashboard/patient/${p.id}`)}
              className="absolute w-4 h-4 bg-blue-500 rounded-full hover:scale-110 transition"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              title={`Patient: ${p.name}`}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
