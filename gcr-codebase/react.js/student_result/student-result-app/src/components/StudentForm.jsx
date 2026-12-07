import React, { useState } from 'react';

function StudentForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData ? initialData.name : '');
  const [section, setSection] = useState(initialData ? initialData.section : '');
  const [marks, setMarks] = useState(initialData ? initialData.marks : '');
  const [grade, setGrade] = useState(initialData ? initialData.grade : '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !section.trim() || marks === '' || !grade.trim()) {
      setError('All fields are required.');
      return;
    }

    const numericMarks = Number(marks);
    if (isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError('Marks must be a valid number between 0 and 100.');
      return;
    }

    setError('');
    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: numericMarks,
      grade: grade.trim().toUpperCase(),
    });
  };

  return (
    <div className="form-card">
      <h2>{initialData ? 'Edit Student' : 'Add New Student'}</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="section">Section</label>
          <input
            id="section"
            type="text"
            placeholder="e.g., A, B, C"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="marks">Marks (0 - 100)</label>
          <input
            id="marks"
            type="number"
            placeholder="Enter marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="grade">Grade</label>
          <select
            id="grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          >
            <option value="">Select Grade</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-success">
            {initialData ? 'Save Changes' : 'Add Student'}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
