const API_URL = `${import.meta.env.VITE_API_BASE_URL}/students`;

export const getStudents = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  const result = await response.json();
  return result.data;
};

export const getStudentById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch student");
  }
  return response.json();
};

export const createStudent = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to create student");
  }
  return result.data;
};

export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to update student");
  }
  return result;
};

export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to delete student");
  }
  return result;
};