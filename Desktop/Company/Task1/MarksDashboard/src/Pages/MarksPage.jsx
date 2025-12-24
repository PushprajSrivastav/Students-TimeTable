import MarksCard from "../components/MarksCard";
import PerformanceCard from "../components/PerformanceCard";
import { useState } from "react";


const getPerformance = (marks) => {
  if (marks >= 80) return "Good";
  if (marks >= 60) return "Average";
  return "Needs Improvement";
};

// Eligibility logic
const checkEligibility = (data, examType) => {
  if (!data) return "N/A";

  // Semester average check
  const semesterAvg = (data.semester + data.mid) / 2;
  if (semesterAvg < 60) return "Not Eligible";

  // Extra rules only for quarterly
  if (examType === "quarterly") {
    // Weekly rule
    if (data.weekly) {
      const weeklyMarks = Object.values(data.weekly);
      if (weeklyMarks.some((m) => m < 50)) {
        return "Not Eligible";
      }
    }

    // Daily rule
    if (data.daily) {
      const dailyMarks = Object.values(data.daily);
      const dailyAvg =
        dailyMarks.reduce((sum, m) => sum + m, 0) / dailyMarks.length;

      if (dailyAvg < 10) return "Not Eligible";
    }
  }

  return "Eligible";
};

//Data

const studentsData = [
  {
    id: 1,
    name: "Harsh",
    academic: {
      quarterly: {
        First: {
          semester: 78,
          mid: 70,
          weekly: { week1: 75, week2: 80, week3: 82, week4: 78 },
          daily: {
            monday: 12,
            tuesday: 14,
            wednesday: 13,
            thursday: 15,
            friday: 14,
            saturday: 13,
          },
        },
        Second: {
          semester: 82,
          mid: 75,
          weekly: { week1: 80, week2: 82, week3: 85, week4: 83 },
          daily: {
            monday: 14,
            tuesday: 15,
            wednesday: 14,
            thursday: 16,
            friday: 15,
            saturday: 14,
          },
        },
        Third: {
          semester: 79,
          mid: 73,
          weekly: { week1: 76, week2: 78, week3: 80, week4: 77 },
          daily: {
            monday: 13,
            tuesday: 14,
            wednesday: 15,
            thursday: 14,
            friday: 13,
            saturday: 12,
          },
        },
        Fourth: {
          semester: 81,
          mid: 76,
          weekly: { week1: 79, week2: 81, week3: 83, week4: 80 },
          daily: {
            monday: 14,
            tuesday: 15,
            wednesday: 16,
            thursday: 15,
            friday: 14,
            saturday: 13,
          },
        },
      },
      halfYearly: {
        "Jan-Jun": { semester: 80, mid: 72 },
        "Jul-Dec": { semester: 85, mid: 78 },
      },
    },
  },

  {
    id: 2,
    name: "Aman",
    academic: {
      quarterly: {
        First: {
          semester: 72,
          mid: 68,
          weekly: { week1: 70, week2: 72, week3: 74, week4: 73 },
          daily: {
            monday: 11,
            tuesday: 12,
            wednesday: 13,
            thursday: 12,
            friday: 11,
            saturday: 10,
          },
        },
        Second: {
          semester: 75,
          mid: 70,
          weekly: { week1: 73, week2: 75, week3: 76, week4: 74 },
          daily: {
            monday: 12,
            tuesday: 13,
            wednesday: 14,
            thursday: 13,
            friday: 12,
            saturday: 11,
          },
        },
        Third: {
          semester: 77,
          mid: 72,
          weekly: { week1: 75, week2: 77, week3: 78, week4: 76 },
          daily: {
            monday: 13,
            tuesday: 14,
            wednesday: 15,
            thursday: 14,
            friday: 13,
            saturday: 12,
          },
        },
        Fourth: {
          semester: 79,
          mid: 74,
          weekly: { week1: 77, week2: 79, week3: 80, week4: 78 },
          daily: {
            monday: 14,
            tuesday: 15,
            wednesday: 16,
            thursday: 15,
            friday: 14,
            saturday: 13,
          },
        },
      },
      halfYearly: {
        "Jan-Jun": { semester: 74, mid: 69 },
        "Jul-Dec": { semester: 78, mid: 73 },
      },
    },
  },
];

/* ---------------- COMPONENT ---------------- */

const MarksPage = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [examType, setExamType] = useState(null);
  const [period, setPeriod] = useState(null);
  const [viewType, setViewType] = useState("semester");

  const data =
    selectedStudent && examType && period
      ? selectedStudent.academic[examType][period]
      : null;

  const average =
    data && viewType === "semester"
      ? (data.semester + data.mid) / 2
      : null;

  const eligibility = data ? checkEligibility(data, examType) : null;

  return (
    <div className="min-h-screen bg-[#5485f7] text-black p-16">
      <h1 className="text-3xl font-bold text-center mb-8">
       Welcome to the Student Dashboard 🎓
      </h1>

      {/* SELECTORS */}
      <div className="flex justify-center gap-4 mb-8">
        <select
          className="border p-2 rounded"
          onChange={(e) => {
            const student = studentsData.find(
              (s) => s.id === Number(e.target.value)
            );
            setSelectedStudent(student);
            setExamType(null);
            setPeriod(null);
          }}
        >
          <option value="">Select Student</option>
          {studentsData.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        {selectedStudent && (
          <select
            className="border p-2 rounded"
            onChange={(e) => {
              setExamType(e.target.value);
              setPeriod(null);
            }}
          >
            <option value="">Exam Type</option>
            <option value="quarterly">Semester wise</option>
            <option value="halfYearly">Mid Marks</option>
          </select>
        )}

        {examType && (
          <select
            className="border p-2 rounded"
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="">Select Period</option>
            {Object.keys(selectedStudent.academic[examType]).map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* VIEW TABS */}
      {data && (
        <div className="flex justify-center gap-8 mb-10">
          <button
            onClick={() => setViewType("semester")}
            className="font-semibold border px-3 py-2 rounded-xl"
          >
            Semester
          </button>

          {examType === "quarterly" && (
            <>
              <button
                onClick={() => setViewType("weekly")}
                className="font-semibold border px-3 py-2 rounded-xl"
              >
                Weekly
              </button>
              <button
                onClick={() => setViewType("daily")}
                className="font-semibold border px-3 py-2 rounded-xl"
              >
                Daily
              </button>
            </>
          )}
        </div>
      )}

      {/* SEMESTER VIEW */}
      {viewType === "semester" && data && (
        <>
          <div className="grid grid-cols-1 gap-6 mb-6">
            <MarksCard title="Semester Marks" marks={data.semester} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PerformanceCard
              label="Performance"
              value={getPerformance(average)}
            />

            <PerformanceCard
              label="Eligibility"
              value={eligibility}
            />
          </div>
        </>
      )}

      {/* WEEKLY VIEW */}
      {viewType === "weekly" && data?.weekly && (
        <div className="grid grid-cols-1 gap-6 mt-6">
          {Object.entries(data.weekly).map(([week, marks]) => (
            <MarksCard
              key={week}
              title={week.toUpperCase()}
              marks={marks}
            />
          ))}
        </div>
      )}

      {/* DAILY VIEW */}
      {viewType === "daily" && data?.daily && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          {Object.entries(data.daily).map(([day, marks]) => (
            <MarksCard
              key={day}
              title={day.toUpperCase()}
              marks={marks}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MarksPage;