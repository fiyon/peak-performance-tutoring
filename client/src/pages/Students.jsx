import { FiUpload, FiUserPlus, FiSearch, FiEdit2, FiTrash2 } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import * as XLSX from "xlsx";
import axios from "axios";
import mammoth from "mammoth";
import AddStudentsModal from "../components/AddStudentsModal";
import { toast } from "react-toastify";

const Students = () => {

  const [show, setShow] = useState(false);
  const [table, setTable] = useState([]);
  const [docText, setDocText] = useState(null);

  const [showModal, setShowModal] = useState(false); 
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const [allStudents, setAllStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [filterSchool, setFilterSchool] = useState("");
  const [filterType, setFilterType] = useState("");

  const fileInputRef = useRef(null);

  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/students", {
        withCredentials: true,
      });

      setAllStudents(res.data);
      setFilteredStudents(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteStudent = async (id) => {

    if (!window.confirm("Delete this student?")) return;

    try {

      await axios.delete(`http://localhost:3000/api/students/${id}`, {
        withCredentials: true,
      });

      toast.success("Student deleted");
      fetchStudents();

    } catch (err) {
      console.log(err);
      toast.error("Delete failed");
    }

  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setShowModal(true);
  };

  const classValues = [...new Set(allStudents.map(s => s.class))];
  const schoolValues = [...new Set(allStudents.map(s => s.school))];

  useEffect(() => {
    let data = [...allStudents];

    if (search) {
      data = data.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.studentId.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterClass) {
      data = data.filter(s => s.class === filterClass);
    }

    if (filterSchool) {
      data = data.filter(s => s.school === filterSchool);
    }

    if (filterType) {
      data = data.filter(s => s.type === filterType);
    }

    setFilteredStudents(data);

  }, [search, filterClass, filterSchool, filterType, allStudents]);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    const ext = file.name.split(".").pop();

    if (ext === "csv" || ext === "xlsx" || ext === "xls") {

      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

      setTable(json);
    }

    if (ext === "docx") {
      const buffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer: buffer });
      setDocText(result.value);
    }
  };

  const handleUpload = async () => {

    if (table.length === 0) return;

    const payload = Object.values(table);

    setUploading(true);
    setProgress(0);

    try {
      await axios.post(
        "http://localhost:3000/api/register-students",
        payload,
        {
          withCredentials: true,
          onUploadProgress: evt => {
            if (!evt.total) return;
            const p = Math.round((evt.loaded / evt.total) * 100);
            setProgress(p);
          }
        }
      );

      toast.success("Students uploaded successfully");
      setUploading(false);
      setProgress(100);

      fetchStudents();

      setShow(false);
      setTable([]);
      setDocText(null);

    } catch (err) {
      toast.error("Upload failed");
      setUploading(false);
      setProgress(0);
      console.log(err);
    }
  };

  return (
    <div className="w-full p-4 overflow-y-auto">

      <h1 className="text-2xl font-bold mb-6 text-teal-400">
        Manage Students
      </h1>

      {/* Search */}
      <div className="mb-4">
        <div className="relative w-full md:w-96">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search name or ID..."
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
          />
        </div>
      </div>

      {/* FILTER ROW */}
      <div className="flex flex-wrap gap-3 mb-6">

        <select
          value={filterSchool}
          onChange={(e)=>setFilterSchool(e.target.value)}
          className="bg-slate-900 text-white border border-teal-500 rounded-md px-3 py-2">
          <option value="">All Schools</option>
          {schoolValues.map((v,i)=>(
            <option key={i} value={v}>{v}</option>
          ))}
        </select>

        <select
          value={filterClass}
          onChange={(e)=>setFilterClass(e.target.value)}
          className="bg-slate-900 text-white border border-teal-500 rounded-md px-3 py-2">
          <option value="">All Classes</option>
          {classValues.map((v,i)=>(
            <option key={i} value={v}>{v}</option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(e)=>setFilterType(e.target.value)}
          className="bg-slate-900 text-white border border-teal-500 rounded-md px-3 py-2">
          <option value="">All Types</option>
          <option value="Day">Day</option>
          <option value="Boarding">Boarding</option>
        </select>

      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mb-6">

        <button
          onClick={() => setShow(true)}
          className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg">
          <FiUpload /> Upload Students
        </button>

        <button
          onClick={() => {
            setEditingStudent(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg">
          <FiUserPlus /> Add Student
        </button>

      </div>

      {/* STUDENTS TABLE */}
      <div className="overflow-x-auto border border-slate-700 rounded-lg">

        <table className="min-w-full text-white text-sm">

          <thead>
            <tr className="bg-slate-800 text-slate-400 uppercase text-xs">
              <th className="px-4 py-3 border">ID</th>
              <th className="px-4 py-3 border">Name</th>
              <th className="px-4 py-3 border">School</th>
              <th className="px-4 py-3 border">Class</th>
              <th className="px-4 py-3 border">Type</th>
              <th className="px-4 py-3 border">Phone</th>
              <th className="px-4 py-3 border w-64">Subjects</th>
              <th className="px-4 py-3 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? 
              filteredStudents.map((s,i)=>(
                <tr key={i} className="even:bg-slate-900">
                  <td className="px-4 py-3 border">{s.studentId}</td>
                  <td className="px-4 py-3 border">{s.name}</td>
                  <td className="px-4 py-3 border">{s.school}</td>
                  <td className="px-4 py-3 border">{s.class}</td>
                  <td className="px-4 py-3 border">{s.type}</td>
                  <td className="px-4 py-3 border">{s.phone}</td>
                  <td className="px-4 py-3 border">
                    {Array.isArray(s.subjects) ? s.subjects.join(", ") : ""}
                  </td>

                  <td className="px-4 py-3 border text-center">

                    <button
                      onClick={() => openEditModal(s)}
                      className="text-blue-400 hover:text-blue-500 mx-2"
                    >
                      <FiEdit2 size={18}/>
                    </button>

                    <button
                      onClick={() => deleteStudent(s._id)}
                      className="text-red-400 hover:text-red-500 mx-2"
                    >
                      <FiTrash2 size={18}/>
                    </button>

                  </td>
                </tr>
              ))
            : (
              <tr>
                <td className="text-center p-4 text-slate-500" colSpan="8">
                  No students found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* UPLOAD MODAL */}
      <AnimatePresence>

        {show && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >

            <motion.div
              className="bg-slate-800 p-6 rounded-lg w-[90vw] max-w-4xl max-h-[90vh] overflow-auto space-y-4"
              initial={{ scale: .8 }} animate={{ scale: 1 }} exit={{ scale: .8 }}
            >

              <div
                onClick={() => fileInputRef.current.click()}
                className="border border-dashed border-teal-400 p-8 rounded-xl flex flex-col items-center gap-4 cursor-pointer"
              >
                <FiUpload className="text-5xl text-teal-400" />
                <h2 className="text-teal-400 font-bold text-xl">Upload Students</h2>

                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept=".xlsx,.xls,.csv,.docx"
                  onChange={handleFile}
                />
              </div>

              {table.length > 0 && (
                <table className="min-w-full text-white border-collapse text-sm">

                  <thead>
                    <tr className="bg-slate-700">
                      {Object.keys(table[0]).map((header, i) => (
                        <th key={i} className="px-4 py-2 border">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {table.map((row, i) => (
                      <tr key={i} className="even:bg-slate-800">
                        {Object.values(row).map((v, j) => (
                          <td key={j} className="px-4 py-2 border">
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>

                </table>
              )}

              {uploading && (
                <div>
                  <p className="text-white mb-1">Uploading {progress}%</p>
                  <div className="w-full h-2 bg-gray-700 rounded">
                    <div
                      style={{ width: `${progress}%` }}
                      className="h-full bg-teal-500 rounded">
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-2">

                <button
                  className="bg-gray-600 px-4 py-2 rounded text-white"
                  onClick={() => {
                    setShow(false);
                    setTable([]);
                    setDocText(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  disabled={uploading}
                  onClick={handleUpload}
                  className="bg-teal-600 px-4 py-2 rounded text-white"
                >
                  Upload
                </button>
              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>


      <AddStudentsModal
        show={showModal}
        student={editingStudent}
        onClose={() => {
          setShowModal(false);
          setEditingStudent(null);
          fetchStudents();
        }}
      />

    </div>
  );
};

export default Students;
