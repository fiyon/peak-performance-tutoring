import React, { useState } from "react";

const initialSubjects = {
  "8-4-4": [
    { id: 1, name: "Mathematics", tutor: "John Doe", goal: "90%", grades: { A: 78, B: 65, C: 50, D: 40 } },
    { id: 2, name: "Physics", tutor: "Sarah Smith", goal: "85%", grades: { A: 75, B: 60, C: 50 } },
  ],
  CBC: [
    { id: 1, name: "Mathematics", tutor: "John Doe", goal: "EE", grades: { EE: 90, ME: 80, E: 70, P: 60, F: 50 } },
    { id: 2, name: "Physics", tutor: "Sarah Smith", goal: "ME", grades: { EE: 90, ME: 80, E: 70, P: 60, F: 50 } },
  ]
};

const gradingSystems = {
  "8-4-4": ["A", "B", "C", "D"],
  CBC: ["EE", "ME", "E", "P", "F"]
};

const SubjectsCurriculum = () => {
  const [gradingSystem, setGradingSystem] = useState("8-4-4");
  const [subjectsData, setSubjectsData] = useState(initialSubjects);

  const handleGradingSystemChange = (system) => setGradingSystem(system);

  const handleGradeChange = (subjectId, gradeKey, value) => {
    setSubjectsData((prev) => ({
      ...prev,
      [gradingSystem]: prev[gradingSystem].map((subj) =>
        subj.id === subjectId
          ? { ...subj, grades: { ...subj.grades, [gradeKey]: value } }
          : subj
      ),
    }));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-teal-400 mb-4">
        Define Subjects, Assign Tutors, Set Goals
      </h2>

      {/* Grading System Toggle */}
      <div className="flex gap-4 mb-4">
        {Object.keys(gradingSystems).map((system) => (
          <button
            key={system}
            onClick={() => handleGradingSystemChange(system)}
            className={`px-4 py-2 rounded border font-semibold transition ${
              gradingSystem === system
                ? "bg-teal-500 text-white border-teal-500"
                : "bg-slate-800 text-white border-slate-700 hover:bg-slate-700"
            }`}
          >
            {system} {system === "CBC" ? "(EE, ME, E, P, F)" : "(Percentage)"}
          </button>
        ))}
      </div>

      {/* Subjects Table */}
      <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 max-w-4xl mx-auto relative overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-700 mb-4">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-white">Subject</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-white">Tutor</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-white">Goal</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-white">Grades</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-white">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {subjectsData[gradingSystem].map((subj) => (
              <tr key={subj.id} className="bg-slate-900 hover:bg-slate-800">
                <td className="px-4 py-2 text-white">{subj.name}</td>
                <td className="px-4 py-2 text-white">{subj.tutor}</td>
                <td className="px-4 py-2 text-white">{subj.goal}</td>
                <td className="px-4 py-2 text-white">
                  <div className="flex flex-col gap-1">
                    {Object.keys(subj.grades).map((gradeKey) => (
                      <div key={gradeKey} className="flex items-center gap-2">
                        <span className="w-8">{gradeKey}:</span>
                        <input
                          type="text"
                          className="w-16 p-1 rounded border border-slate-600 text-black"
                          value={subj.grades[gradeKey]}
                          onChange={(e) => handleGradeChange(subj.id, gradeKey, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button className="px-2 py-1 bg-yellow-500 text-white rounded">Edit</button>
                  <button className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Add Subject Button */}
        <div className="mb-4">
          <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded transition">
            + Add Subject
          </button>
        </div>

        {/* Sticky Save Changes Button */}
        <div className="sticky bottom-0 bg-slate-900 border-t border-slate-700 p-4 flex justify-end">
          <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubjectsCurriculum;
