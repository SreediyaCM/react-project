import React, { useState } from "react";

import '../styles/Add.css';

function Add() {

  const [formData, setFormData] = useState({

    name: '',
    email: '',
    dept: '',
    address: '',
    phno: ''

  });

  const [message, setMessage] = useState('');


  // Handle Input
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.id]: e.target.value

    });

  };


  // Submit Form
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        '/api/students',
        {

          method: 'POST',

          headers: {

            'Content-Type': 'application/json'

          },

          body: JSON.stringify(formData)

        }
      );

      const data = await response.json();

      if(response.ok){

        setMessage('Student added successfully!');

        setFormData({

          name: '',
          email: '',
          dept: '',
          address: '',
          phno: ''

        });

        // Remove message after 3 seconds
        setTimeout(() => {

          setMessage('');

        }, 3000);

      } else {

        setMessage(data.message);

      }

    } catch(err) {


      setMessage('Server error. Is backend running?');

    }

  };


  return (

    <>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">
          NAME:
        </label>

        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br />

        <label htmlFor="email">
          EMAIL:
        </label>

        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br />

        <label htmlFor="dept">
          DEPARTMENT:
        </label>

        <input
          type="text"
          id="dept"
          value={formData.dept}
          onChange={handleChange}
          required
        />

        <br />

        <label htmlFor="address">
          ADDRESS:
        </label>

        <textarea
          id="address"
          rows={3}
          value={formData.address}
          onChange={handleChange}
        />

        <br />

        <label htmlFor="phno">
          PH NO:
        </label>

        <input
          type="tel"
          id="phno"
          value={formData.phno}
          onChange={handleChange}
          required
        />

        <br />

        <button type="submit">
          Add
        </button>

      </form>

      {
        message && <p>{message}</p>
      }

    </>

  );

}

export default Add;