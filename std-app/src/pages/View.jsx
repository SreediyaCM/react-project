import React, { useEffect, useState } from "react";

function View() {

  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');


  // Fetch Students
  const fetchStudents = async () => {

    try {

      const response = await fetch('/api/students');

      const data = await response.json();

      setStudents(data);

    } catch(err) {

      setError('Failed to fetch students');

    } finally {

      setLoading(false);

    }

  };


  // Delete Student
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Delete this student?'
    );

    if(!confirmDelete) return;

    try {

      const response = await fetch(
        `/api/students/${id}`,
        {

          method: 'DELETE'

        }
      );

      if(response.ok){

        setStudents(

          students.filter(
            (student) => student._id !== id
          )

        );

      }

    } catch(err) {

      alert('Delete failed');

    }

  };


  useEffect(() => {

    fetchStudents();

  }, []);


  if(loading){

    return <p>Loading students...</p>;

  }


  if(error){

    return <p>{error}</p>;

  }


  return (

    <div>

      <h2>Student List</h2>

      {
        students.length === 0 ? (

          <p>No students added yet.</p>

        ) : (

          <table
            border="1"
            cellPadding="8"
            style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}
          >

            <thead>

              <tr>

                <th>#</th>

                <th>Name</th>

                <th>Email</th>

                <th>Department</th>

                <th>Address</th>

                <th>Phone</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                students.map((student, index) => (

                  <tr key={student._id}>

                    <td>{index + 1}</td>

                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>{student.dept}</td>

                    <td>{student.address}</td>

                    <td>{student.phno}</td>

                    <td>

                      <button
                        onClick={() =>
                          handleDelete(student._id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        )
      }

    </div>

  );

}

export default View;
