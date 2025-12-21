import React, { useState } from "react";
import { HiChevronDown, HiChevronRight } from "react-icons/hi";

const initialHolidays = [
  { id: 1, name: "Public Holiday", start: "2025-12-25", end: "2025-12-26", pauseAttendance: true },
];

const AcademicCalendarEngine = () => {
  const [openHolidays, setOpenHolidays] = useState(true);
  const [currentSession, setCurrentSession] = useState({
    name: "Nov 2025 Block",
    startDate: "2025-11-01",
    endDate: "2025-11-14",
    enrolledStudents: 45,
    subjects: 5,
    tutors: 3,
    attendanceCompletion: 80,
  });
  const [holidays, setHolidays] = useState(initialHolidays);

  const handleHolidayChange = (id, key, value) => {
    setHolidays((prev) =>
      prev.map((h) => (h.id === id ? { ...h, [key]: value } : h))
    );
  };

  return (
    <div className="space-y-6 p-6">
      {/* Current Session Overview */}
      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="text-teal-400 font-bold">{currentSession.name} [ACTIVE]</span>
        </div>
        <div className="flex gap-4 text-white">
          <span>Enrolled Students: {currentSession.enrolledStudents}</span>
          <span>Subjects: {currentSession.subjects}</span>
          <span>Tutors Assigned: {currentSession.tutors}</span>
          <span>Attendance: {currentSession.attendanceCompletion}%</span>
        </div>
      </div>

      {/* Session Lifecycle Manager */}
      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex gap-4 items-center">
          <div>
            <label className="text-white font-semibold">Start Date:</label>
            <input
              type="date"
              value={currentSession.startDate}
              className="ml-2 p-1 rounded border border-slate-700 bg-slate-800 text-white"
              onChange={(e) =>
                setCurrentSession({ ...currentSession, startDate: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-white font-semibold">End Date:</label>
            <input
              type="date"
              value={currentSession.endDate}
              className="ml-2 p-1 rounded border border-slate-700 bg-slate-800 text-white"
              onChange={(e) =>
                setCurrentSession({ ...currentSession, endDate: e.target.value })
              }
            />
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-white font-semibold">Progress:</span>
          <div className="w-48 h-4 bg-slate-700 rounded overflow-hidden">
            <div
              className="h-full bg-teal-400"
              style={{ width: `${currentSession.attendanceCompletion}%` }}
            />
          </div>
          <span className="text-white">{currentSession.attendanceCompletion}%</span>
        </div>
      </div>

      {/* Archive / Initialize Next Session */}
      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex gap-4">
        <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded">
          Archive Current Session
        </button>
        <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded">
          Initialize Next Session
        </button>
      </div>

      {/* Holiday Management */}
      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
        <h3
          className="flex items-center gap-2 text-teal-400 font-bold mb-2 cursor-pointer"
          onClick={() => setOpenHolidays(!openHolidays)}
        >
          Holidays & Breaks {openHolidays ? <HiChevronDown /> : <HiChevronRight />}
        </h3>
        {openHolidays && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-white">
                    Holiday Name
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-white">
                    Start Date
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-white">
                    End Date
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-semibold text-white">
                    Pause Attendance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {holidays.map((h) => (
                  <tr key={h.id} className="bg-slate-900 hover:bg-slate-800">
                    <td className="px-4 py-2 text-white">{h.name}</td>
                    <td className="px-4 py-2">
                      <input
                        type="date"
                        value={h.start}
                        className="p-1 rounded border border-slate-700 bg-slate-800 text-white"
                        onChange={(e) => handleHolidayChange(h.id, "start", e.target.value)}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="date"
                        value={h.end}
                        className="p-1 rounded border border-slate-700 bg-slate-800 text-white"
                        onChange={(e) => handleHolidayChange(h.id, "end", e.target.value)}
                      />
                    </td>
                    <td className="px-4 py-2 flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={h.pauseAttendance}
                        onChange={(e) =>
                          handleHolidayChange(h.id, "pauseAttendance", e.target.checked)
                        }
                        className="w-4 h-4"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded">
              + Add Holiday
            </button>
          </div>
        )}
      </div>

      {/* Notifications & Alerts */}
      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
        <h3 className="text-teal-400 font-bold mb-2">Notifications & Alerts</h3>
        <div className="flex flex-col gap-2 text-white">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked readOnly />
            Alert 1 day before session starts
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked readOnly />
            Alert for low attendance (&lt;75%)
          </label>
        </div>
      </div>

      {/* Sticky Save Changes Button */}
      <div className="sticky bottom-0 bg-slate-900 border-t border-slate-700 p-4 flex justify-end">
        <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default AcademicCalendarEngine;
