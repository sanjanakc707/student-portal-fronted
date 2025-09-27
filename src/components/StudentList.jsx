import React, { useState, useEffect } from 'react';
import { fetchData } from '../services/api'; // Adjust the relative path if needed
import StudentPage from '../pages/StudentPage'; // Adjust the relative path if needed
import { isAuthenticated } from '../utils/auth'; // New import for auth utility
import { useNavigate } from 'react-router-dom'; // For navigation

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Initialize navigation

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login'); // Redirect to login if not authenticated
      return;
    }

    const fetchStudents = async () => {
      try {
        const data = await fetchData('/api/students'); // Use the centralized API function
        console.log('API Response:', data);
        console.log('Data type:', typeof data);
        console.log('Is array:', Array.isArray(data));
        setStudents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('API Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <StudentPage students={students} />
  );
};

export default StudentList;
