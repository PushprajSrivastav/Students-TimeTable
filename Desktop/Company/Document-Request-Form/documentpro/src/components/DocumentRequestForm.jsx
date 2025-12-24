import { useState } from "react";

const DocumentRequestForm = () => {
  const [formData, setFormData] = useState({
    academicYear: "",
    branch: "",
    semester: "",
    section: "",
    roll: "",
    document: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      ...formData,
      status: "Pending",
      id: Date.now(),
    };

    // ✅ get old requests safely
    const existing = JSON.parse(
      localStorage.getItem("documentRequests") || "[]"
    );

    // ✅ add new card
    const updatedRequests = [...existing, newRequest];

    // ✅ save array
    localStorage.setItem(
      "documentRequests",
      JSON.stringify(updatedRequests)
    );

    // ✅ notify status component
    window.dispatchEvent(new Event("documentRequestUpdated"));

    // ✅ reset form
    setFormData({
      academicYear: "",
      branch: "",
      semester: "",
      section: "",
      roll: "",
      document: "",
      description: "",
    });
  };

  return (
    <div className="flex justify-center px-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Document Request Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <select name="academicYear" value={formData.academicYear} onChange={handleChange} required className="w-full border p-2 rounded">
            <option value="">Select Academic Year</option>
            <option>2024-2025</option>
            <option>2025-2026</option>
          </select>

          <select name="branch" value={formData.branch} onChange={handleChange} required className="w-full border p-2 rounded">
            <option value="">Select Branch</option>
            <option>B.Tech CSE</option>
          </select>

          <select name="semester" value={formData.semester} onChange={handleChange} required className="w-full border p-2 rounded">
            <option value="">Select Semester</option>
            {[1,2,3,4,5,6,7,8].map(s => (
              <option key={s}>Semester {s}</option>
            ))}
          </select>

          <select name="section" value={formData.section} onChange={handleChange} required className="w-full border p-2 rounded">
            <option value="">Select Section</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
            <option>D</option>
          </select>

          <input
            type="text"
            name="roll"
            value={formData.roll}
            placeholder="Roll Number"
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <select name="document" value={formData.document} onChange={handleChange} required className="w-full border p-2 rounded">
            <option value="">Select Document</option>
            <option>Character Certificate</option>
            <option>Transfer Certificate</option>
            <option>Marksheet</option>
          </select>

          <textarea
            name="description"
            value={formData.description}
            placeholder="Reason / Description"
            rows="3"
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-medium">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default DocumentRequestForm;