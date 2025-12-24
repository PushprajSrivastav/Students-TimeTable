import Navbar from "./components/Navbar";
import DocumentRequestForm from "./components/DocumentRequestForm";
import RequestStatus from "./components/RequestStatus";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* MAIN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* LEFT: FORM */}
          <DocumentRequestForm />

          {/* RIGHT: STATUS */}
          <RequestStatus />

        </div>
      </div>
    </div>
  );
};

export default App;