import { useParams } from "react-router-dom";
import { useState } from "react";
import Card from "../ui/Card";

// Mock data with PDF links (stored in public/reports/)
const mockPatients: any = {
  "P-1001": {
    id: "P-1001",
    name: "John Doe",
    gender: "Male",
    dob: "1990-01-15",
    status: "Stable",
    weight: "75 kg",
    contact: "9876543210",
    address: "Ward 2, Room 3",
    records: [
      { treatment: "X-Ray", date: "2025-08-15", notes: "Normal" },
      { treatment: "Blood Test", date: "2025-08-20", notes: "OK" },
    ],
    movements: [
      { time: "09:15", location: "Ward 2 → Radiology" },
      { time: "09:25", location: "ICU → OT-1" },
    ],
    reports: [
      {
        id: 1,
        type: "Blood Report",
        date: "2025-08-20",
        file: "/reports/blood-report.pdf",
      },
      {
        id: 2,
        type: "X-Ray Report",
        date: "2025-08-15",
        file: "/reports/xray-report.pdf",
      },
    ],
  },
};

export default function PatientDetail() {
  const { id } = useParams();
  const patient = mockPatients[id as keyof typeof mockPatients];
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(patient);
  const [selectedReport, setSelectedReport] = useState<any>(null);

  if (!patient) return <div>Patient not found.</div>;

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    console.log("Updated patient:", formData);
    setIsEditing(false);
    alert("Patient info updated (mock).");
  };

  return (
    <div className="space-y-6">
      {/* Patient Profile */}
      <Card title="Patient Profile">
        {!isEditing ? (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><strong>Patient ID:</strong> {patient.id}</div>
            <div><strong>Name:</strong> {patient.name}</div>
            <div><strong>Gender:</strong> {patient.gender}</div>
            <div><strong>DOB:</strong> {patient.dob}</div>
            <div><strong>Status:</strong> {patient.status}</div>
            <div><strong>Weight:</strong> {patient.weight}</div>
            <div><strong>Contact:</strong> {patient.contact}</div>
            <div><strong>Address:</strong> {patient.address}</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-medium">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium">Gender</label>
              <input
                type="text"
                value={formData.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium">DOB</label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => handleChange("dob", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium">Status</label>
              <input
                type="text"
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium">Weight</label>
              <input
                type="text"
                value={formData.weight}
                onChange={(e) => handleChange("weight", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium">Contact</label>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => handleChange("contact", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium">Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700"
            >
              Edit
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg border hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700"
              >
                Save
              </button>
            </>
          )}
        </div>
      </Card>

      {/* Test Reports */}
      <Card title="Test Reports">
        <ul className="text-sm space-y-2">
          {patient.reports.map((r: any) => (
            <li key={r.id} className="flex justify-between items-center border-b pb-2">
              <div>
                <strong>{r.type}</strong> - {r.date}
              </div>
              <button
                onClick={() => setSelectedReport(r)}
                className="text-brand-600 hover:underline"
              >
                View
              </button>
            </li>
          ))}
        </ul>
      </Card>

      {/* Medical Records */}
      <Card title="Medical Records">
        <ul className="text-sm space-y-2">
          {patient.records.map((r: any, i: number) => (
            <li key={i} className="border-b pb-2">
              <strong>{r.treatment}</strong> - {r.date} ({r.notes})
            </li>
          ))}
        </ul>
      </Card>

      {/* Movements */}
      <Card title="Recent Movements">
        <ul className="text-sm space-y-2">
          {patient.movements.map((m: any, i: number) => (
            <li key={i}>
              <strong>{m.time}</strong> - {m.location}
            </li>
          ))}
        </ul>
      </Card>

      {/* Report Viewer Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl2 shadow-lg p-6 w-full max-w-3xl h-[80vh] flex flex-col">
            <h3 className="text-lg font-semibold mb-4">
              {selectedReport.type} ({selectedReport.date})
            </h3>

            {/* PDF Viewer */}
            <iframe
              src={selectedReport.file}
              title={selectedReport.type}
              className="flex-1 w-full border rounded"
            ></iframe>

            <div className="flex justify-between mt-4">
              <a
                href={selectedReport.file}
                download
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Download
              </a>
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
