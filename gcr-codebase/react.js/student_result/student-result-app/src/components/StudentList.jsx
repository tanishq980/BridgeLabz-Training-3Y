import React, { useState } from 'react';

function StudentList({
  students,
  loading,
  onLoadStudents,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewDetailsClick,
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="toolbar">
        <div className="toolbar-actions">
          <button
            className="btn-primary"
            onClick={onLoadStudents}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Load Students'}
          </button>
          <button className="btn-success" onClick={onAddClick}>
            Add Student
          </button>
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Search by name, section, grade..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          <p>
            {students.length === 0
              ? 'No students loaded. Click "Load Students" to fetch records from the server.'
              : 'No matching students found.'}
          </p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>
                  <span className="badge">{student.grade}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-info"
                      onClick={() => onViewDetailsClick(student)}
                    >
                      View Details
                    </button>
                    <button
                      className="btn-warning"
                      onClick={() => onEditClick(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => onDeleteClick(student.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
