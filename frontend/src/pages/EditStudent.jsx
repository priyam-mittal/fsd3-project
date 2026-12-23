import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", course: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStudent() {
      try {
        const res = await fetch(`/api/students/${id}`);
        if (!res.ok) throw new Error("Failed to load student");
        const data = await res.json();
        if (active) {
          setFormData({
            name: data.name ?? "",
            email: data.email ?? "",
            course: data.course ?? "",
          });
        }
      } catch (err) {
        if (active) setError(err.message || "Error loading student");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStudent();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`/api/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to update student");
      navigate("/students");
    } catch (err) {
      setError(err.message || "Error updating student");
    }
  }

  if (loading) return <p className="p-4">Loading student...</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4 p-4">
      <h1 className="text-xl font-semibold">Edit Student</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full rounded border p-2"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="w-full rounded border p-2"
        required
      />
      <input
        type="text"
        placeholder="Course"
        value={formData.course}
        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
        className="w-full rounded border p-2"
      />

      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Save Changes
      </button>
    </form>
  );
}