import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from './services/studentService';

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState('list'); // 'list' | 'add' | 'edit' | 'details'
  const [loading, setLoading] = useState(false);

  const handleLoadStudents = async () => {
    setLoading(true);
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (error) {
      alert('Error loading students. Make sure JSON Server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubmit = async (studentData) => {
    try {
      await addStudent(studentData);
      alert('Student added successfully! Click "Load Students" to refresh the list.');
      setMode('list');
    } catch (error) {
      alert('Failed to add student. Check if JSON Server is running.');
    }
  };

  const handleEditSubmit = async (studentData) => {
    try {
      await updateStudent(selectedStudent.id, studentData);
      alert('Student updated successfully! Click "Load Students" to refresh the list.');
      setSelectedStudent(null);
      setMode('list');
    } catch (error) {
      alert('Failed to update student. Check if JSON Server is running.');
    }
  };

  const handleDeleteClick = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?');
    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      alert('Student deleted successfully! Click "Load Students" to refresh the list.');
    } catch (error) {
      alert('Failed to delete student. Check if JSON Server is running.');
    }
  };

  const handleOpenAdd = () => {
    setSelectedStudent(null);
    setMode('add');
  };

  const handleOpenEdit = (student) => {
    setSelectedStudent(student);
    setMode('edit');
  };

  const handleOpenDetails = (student) => {
    setSelectedStudent(student);
    setMode('details');
  };

  const handleCancel = () => {
    setSelectedStudent(null);
    setMode('list');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Result Management System</h1>
      </header>

      <main>
        {mode === 'list' && (
          <StudentList
            students={students}
            loading={loading}
            onLoadStudents={handleLoadStudents}
            onAddClick={handleOpenAdd}
            onEditClick={handleOpenEdit}
            onDeleteClick={handleDeleteClick}
            onViewDetailsClick={handleOpenDetails}
          />
        )}

        {mode === 'add' && (
          <StudentForm
            onSubmit={handleAddSubmit}
            onCancel={handleCancel}
          />
        )}

        {mode === 'edit' && (
          <StudentForm
            initialData={selectedStudent}
            onSubmit={handleEditSubmit}
            onCancel={handleCancel}
          />
        )}

        {mode === 'details' && (
          <StudentDetails
            student={selectedStudent}
            onBack={handleCancel}
          />
        )}
      </main>
    </div>
  );
}

export default App;
