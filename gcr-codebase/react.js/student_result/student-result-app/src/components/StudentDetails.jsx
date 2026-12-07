import React from 'react';

function StudentDetails({ student, onBack }) {
  if (!student) return null;

  return (
    <div className="details-card">
      <h2>Student Result Details</h2>

      <div className="detail-row">
        <span className="detail-label">Student ID:</span>
        <span>{student.id}</span>
      </div>

      <div className="detail-row">
        <span className="detail-label">Name:</span>
        <span>{student.name}</span>
      </div>

      <div className="detail-row">
        <span className="detail-label">Section:</span>
        <span>{student.section}</span>
      </div>

      <div className="detail-row">
        <span className="detail-label">Marks Obtained:</span>
        <span>{student.marks} / 100</span>
      </div>

      <div className="detail-row">
        <span className="detail-label">Grade:</span>
        <span className="badge">{student.grade}</span>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={onBack}>
          Back to List
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;
