import { useEffect, useState } from "react";

const RequestStatus = () => {
  const [requests, setRequests] = useState(() => {
    const data = JSON.parse(
      localStorage.getItem("documentRequests") || "[]"
    );
    return data;
  });

  const loadRequests = () => {
    const data = JSON.parse(
      localStorage.getItem("documentRequests") || "[]"
    );
    setRequests(data);
  };

  useEffect(() => {
    window.addEventListener("documentRequestUpdated", loadRequests);
    return () =>
      window.removeEventListener("documentRequestUpdated", loadRequests);
  }, []);

  if (requests.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500">
        No request submitted yet
      </p>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-center text-blue-600">
        Request Status
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {requests.map((req) => (
          <div
            key={req.id}
            className="bg-white shadow-lg rounded-xl p-4 text-sm"
          >
            <p><strong>Academic Year:</strong> {req.academicYear}</p>
            <p><strong>Branch:</strong> {req.branch}</p>
            <p><strong>Semester:</strong> {req.semester}</p>
            <p><strong>Section:</strong> {req.section}</p>
            <p><strong>Roll:</strong> {req.roll}</p>
            <p><strong>Document:</strong> {req.document}</p>
            <p><strong>Description:</strong> {req.description}</p>

            <p className="mt-2">
              <strong>Status:</strong>{" "}
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                {req.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestStatus;