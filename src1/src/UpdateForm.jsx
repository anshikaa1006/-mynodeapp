import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function UpdateForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    students,
    getRecords,
    updateRecord,
    isLoading,
    recordsError,
  } = useStudentStore();
  const [formData, setFormData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const student = students.find((record) => String(record.id) === id);

  useEffect(() => {
    if (students.length === 0) getRecords();
  }, [getRecords, students.length]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...student,
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const updated = await updateRecord(id, {
        ...student,
        ...formData,
        marks: Number(formData?.marks ?? student.marks),
      });
      if (updated) navigate("/students");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <p className="hf p3 bg20">Loading student record...</p>;
  }

  if (recordsError) {
    return <p className="hf p3 bg20" role="alert">Could not load student records: {recordsError}</p>;
  }

  if (!student) {
    return (
      <div className="hf fyc p3 bg71">
        <p>Student record not found.</p>
        <button type="button" className="bg50" onClick={() => navigate("/students")}>
          Back to students
        </button>
      </div>
    );
  }

  return (
    <div className="hf fyc p3 bg71" style={{ position: "fixed", inset: 0 }}>
      <h2>Update Student Record</h2>
      <form onSubmit={handleSubmit} className="fy bg70 p3 br2" style={{ width: "275px" }}>
        <button
          type="button"
          className="bg31"
          onClick={() => navigate("/students")}
          style={{ marginLeft: "auto", display: "block" }}
        >
          Cancel
        </button>
        <label>
          Roll Number
          <input
            type="text"
            name="roll_number"
            value={formData?.roll_number ?? student.roll_number ?? ""}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Section
          <input
            type="text"
            name="section"
            value={formData?.section ?? student.section ?? ""}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData?.name ?? student.name ?? ""}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Marks
          <input
            type="number"
            name="marks"
            value={formData?.marks ?? student.marks ?? ""}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit" disabled={isSubmitting} className="bg50 mt2">
          {isSubmitting ? "Updating..." : "Update Record"}
        </button>
      </form>
    </div>
  );
}
