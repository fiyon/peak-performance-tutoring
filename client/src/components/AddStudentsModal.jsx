import React, { useState } from "react";
import { Transition } from "@headlessui/react";

export default function AddStudentsModal({ show, onClose }) {
  const [students, setStudents] = useState([
    { studentId: "", name: "", parentPhone: "", school: "", className: "", type: "", subjects: "" }
  ]);
  const [errors, setErrors] = useState({});

  const handleSaveStudents = () => {
    let hasError = false;
    const newErrors = {};

    const processedStudents = students.map((student, index) => {
      const studentErrors = {};
      ["studentId", "name", "parentPhone", "school", "className", "type", "subjects"].forEach(field => {
        if (!student[field] || student[field].trim() === "") {
          studentErrors[field] = "Required";
          hasError = true;
        }
      });
      if (Object.keys(studentErrors).length > 0) newErrors[index] = studentErrors;

      return {
        ...student,
        subjects: student.subjects.split(",").map(s => s.trim())
      };
    });

    if (hasError) {
      setErrors(newErrors);
      alert("Please fill all required fields!");
      return;
    }

    console.log("Students to save:", processedStudents);

    // Reset table and close modal
    setStudents([{ studentId: "", name: "", parentPhone: "", school: "", className: "", type: "", subjects: "" }]);
    setErrors({});
    onClose();
  };

  return (
    <Transition
      show={show}
      enter="transition ease-out duration-300"
      enterFrom="opacity-0 scale-95"
      enterTo="opacity-100 scale-100"
      leave="transition ease-in duration-200"
      leaveFrom="opacity-100 scale-100"
      leaveTo="opacity-0 scale-95"
    >
      <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm ">
        <div className="bg-slate-800 rounded-lg w-full max-w-6xl p-6 relative transform transition-all shadow-lg border border-slate-700">
          <h2 className="text-2xl font-bold text-teal-400 mb-4">Add Students</h2>

          {/* Scrollable Table */}
          <div className="overflow-x-auto max-h-80 mb-4">
            <table className="min-w-full table-auto border-collapse">
              <thead>
                <tr className="bg-slate-800 text-slate-200">
                  {["Student ID", "Name", "Parent Phone", "School", "Class", "Type", "Subjects", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-2 border-b border-slate-700 text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-slate-900/40" : "bg-slate-800/20"}>
                    {["studentId", "name", "parentPhone", "school", "className", "type", "subjects"].map((field) => (
                      <td key={field} className="px-2 py-2 border-b border-slate-700">
                        <input
                          type="text"
                          value={student[field]}
                          onChange={(e) => {
                            const newStudents = [...students];
                            newStudents[index][field] = e.target.value;
                            setStudents(newStudents);
                          }}
                          className={`w-full min-w-[140px] p-2 rounded bg-slate-800 text-slate-200 border focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                            errors[index] && errors[index][field] ? "border-red-500" : "border-slate-700"
                          }`}
                          placeholder={field}
                        />
                      </td>
                    ))}

                    <td className="px-2 py-2 border-b border-slate-700">
                      <button
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500 transition"
                        onClick={() => {
                          const newStudents = [...students];
                          newStudents.splice(index, 1);
                          setStudents(newStudents);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center">
            <button
              className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-400 transition"
              onClick={() =>
                setStudents([...students, { studentId: "", name: "", parentPhone: "", school: "", className: "", type: "", subjects: "" }])
              }
            >
              Add Row
            </button>

            <div className="flex space-x-2">
              <button
                className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition"
                onClick={() => {
                  onClose();
                  setStudents([{ studentId: "", name: "", parentPhone: "", school: "", className: "", type: "", subjects: "" }]);
                  setErrors({});
                }}
              >
                Cancel
              </button>

              <button
                className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-400 transition"
                onClick={handleSaveStudents}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
}
