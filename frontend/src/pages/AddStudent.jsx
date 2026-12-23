import { useNavigate, Link } from "react-router";
import StudentForm from "../components/StudentForm";
import { createStudent } from "../services/student.service";

function AddStudent() {
  const navigate = useNavigate();

  const handleSubmit = async (studentData) => {
    await createStudent(studentData);
    navigate("/students");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/students" className="text-sm text-blue-600">
          ← Back to Students
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-slate-800">
          Add New Student
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter student information below.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StudentForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default AddStudent;