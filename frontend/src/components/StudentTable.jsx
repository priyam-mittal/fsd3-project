import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500">No students found.</div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Roll Number</th>
            <th className="px-5 py-4">Branch</th>
            <th className="px-5 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((student) => (
            <tr key={student._id} className="hover:bg-slate-50">
              <td className="px-5 py-4 font-medium text-slate-800">
                {student.name}
              </td>
              <td className="px-5 py-4 text-slate-600">{student.email}</td>
              <td className="px-5 py-4 text-slate-600">{student.rollNumber}</td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                  {student.branch}
                </span>
              </td>
              <td className="px-5 py-4">
                <div className="flex gap-3">
                  <Link
                    to={`/students/edit/${student._id}`}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit student"
                  >
                    <Pencil size={18} />
                  </Link>
                  <button
                    onClick={() => onDelete(student._id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete student"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;