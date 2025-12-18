import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import './App.css'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

function App() {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    category: 'General'
  });

  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const fetchEvents = () => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:4000/events', {
      headers: { 'auth-token': token }
    })
      .then(response => {
        setEvents(response.data);
      })
      .catch(error => {
        console.error('Error fetching events:', error);
      });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    axios.post('http://localhost:4000/events', formData, {
      headers: { 'auth-token': token }
    })
      .then(response => {
        setFormData({
          title: '',
          description: '',
          location: '',
          date: '',
          category: 'General'
        });
        fetchEvents();
        setIsModalOpen(false);
      })
      .catch(error => {
        console.error('Error adding event:', error);
        alert('Failed to add event.');
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    const token = localStorage.getItem('token');
    axios.delete(`http://localhost:4000/events/${id}`, {
      headers: { 'auth-token': token }
    })
      .then(response => {
        fetchEvents();
      })
      .catch(error => {
        console.error('Error deleting event:', error);
      });
  };

  if (loading || !user) return null;

  return (
    <div className="container">
      <nav className="navbar">
        <h4>Dashboard</h4>
        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-success"
            onClick={() => setIsModalOpen(true)}
          >
            Add Event
          </button>
          <Link className="btn btn-primary" to="/home">
            Home
          </Link>
        </div>
      </nav>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Category</th>
              <th scope="col">Date</th>
              <th scope="col">Location</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events?.map(event => (
              <tr key={event._id}>
                <td>{event.title}</td>
                <td>
                  <span className={`badge badge-${event.category?.toLowerCase() || 'general'}`}>
                    {event.category || 'General'}
                  </span>
                </td>
                <td>{new Date(event.date).toLocaleDateString()}</td>
                <td>{event.location}</td>
                <td>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link className="btn btn-primary btn-sm" to={`/update/${event._id}`}>
                      Update
                    </Link>
                    <button
                      onClick={() => handleDelete(event._id)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={(e) => {
          if (e.target.className === 'modal-overlay') setIsModalOpen(false);
        }}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add New Event</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="title">Title</label>
                  <input
                    onChange={handleInputChange}
                    value={formData.title}
                    type="text"
                    className="form-control"
                    name="title"
                    id="title"
                    placeholder="Event Title"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <select
                    onChange={handleInputChange}
                    value={formData.category}
                    className="form-control"
                    name="category"
                    id="category"
                  >
                    <option value="General">General</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    onChange={handleInputChange}
                    value={formData.description}
                    className="form-control"
                    name="description"
                    id="description"
                    placeholder="Enter Description"
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    onChange={handleInputChange}
                    value={formData.location}
                    type="text"
                    className="form-control"
                    name="location"
                    id="location"
                    placeholder="Enter Location"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input
                    onChange={handleInputChange}
                    value={formData.date}
                    type="date"
                    className="form-control"
                    name="date"
                    id="date"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Add Event
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
