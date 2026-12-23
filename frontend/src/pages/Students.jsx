import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus, Search } from "lucide-react";
import StudentTable from "../components/StudentTable";
import { getStudents, deleteStudent } from "../services/student.service";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((student) => student._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();
    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.rollNumber.toLowerCase().includes(searchText)
    );
  });

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Students</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage all registered students.
          </p>
        </div>
        <Link
          to="/students/add"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Student
        </Link>
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 md:max-w-md">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, email or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading students...</p>
        ) : error ? (
          <p className="p-8 text-center text-red-500">{error}</p>
        ) : (
          <StudentTable students={filteredStudents} onDelete={handleDelete} />
        )}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Showing {filteredStudents.length} of {students.length} students
      </p>
    </div>
  );
}

export default Students;