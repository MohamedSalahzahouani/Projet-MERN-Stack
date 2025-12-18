import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

function Update() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        date: '',
        category: 'General'
    });

    useEffect(() => {
        const token = localStorage.getItem('token');
        axios.get(`http://localhost:4000/events/${id}`, {
            headers: { 'auth-token': token }
        })
            .then(response => {
                setEvent(response.data);
                setFormData({
                    title: response.data.title,
                    description: response.data.description,
                    location: response.data.location,
                    date: response.data.date ? response.data.date.split('T')[0] : '',
                    category: response.data.category || 'General'
                });
                setIsLoading(false);
            })
            .catch(error => {
                alert('Error fetching event: ' + error.message);
                setIsLoading(false);
            });
    }, [id]);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = e => {
        e.preventDefault();

        const token = localStorage.getItem('token');
        axios.put(`http://localhost:4000/events/${id}`, formData, {
            headers: { 'auth-token': token }
        })
            .then(() => {
                alert('Event updated successfully!');
                navigate('/dashboard');
            })
            .catch(error => {
                alert('Error updating event: ' + error.message);
            });
    };

    return (
        <div className="container">
            <nav className="navbar">
                <h4>Update Event</h4>
                <div className="nav-actions">
                    <Link className="btn btn-primary" to="/dashboard">
                        Back to Dashboard
                    </Link>
                </div>
            </nav>

            <div className="form-container">
                {isLoading ? (
                    <h3>Loading...</h3>
                ) : (
                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label htmlFor="title">Title</label>
                            <input
                                type="text"
                                className="form-control"
                                name="title"
                                id="title"
                                placeholder="Event Title"
                                value={formData.title}
                                onChange={handleInputChange}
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
                                className="form-control"
                                name="description"
                                id="description"
                                placeholder="Enter Description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="3"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="location">Location</label>
                            <input
                                type="text"
                                className="form-control"
                                name="location"
                                id="location"
                                placeholder="Enter Location"
                                value={formData.location}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="date">Date</label>
                            <input
                                type="date"
                                className="form-control"
                                name="date"
                                id="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Update Event
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Update;
