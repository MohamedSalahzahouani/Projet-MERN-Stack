import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const { user, logout, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && (!user || user.role !== 'admin')) {
            navigate('/home');
        }
    }, [user, loading, navigate]);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:4000/events', {
                    headers: { 'auth-token': token }
                });
                setEvents(response.data);
            } catch (error) {
                console.error('Error fetching events:', error);
            }
        };

        if (user && user.role === 'admin') {
            fetchEvents();
        }
    }, [user]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:4000/events/${id}`, {
                headers: { 'auth-token': token }
            });
            setEvents(events.filter(event => event._id !== id));
        } catch (error) {
            console.error('Error deleting event:', error);
        }
    };

    if (loading || !user) return null;

    return (
        <div className="container">
            <nav className="navbar">
                <h4>Admin Dashboard</h4>
                <div className="nav-actions">
                    <span style={{ display: 'flex', alignItems: 'center', fontWeight: '600', color: 'var(--primary-color)' }}>
                        Admin: {user.username}
                    </span>
                    <Link className="btn btn-primary" to="/home">
                        Home
                    </Link>
                    <button className="btn btn-danger" onClick={logout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="table-container">
                <h5 style={{ padding: '20px', borderBottom: '1px solid #eee' }}>All User Events</h5>
                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">User</th>
                            <th scope="col">Title</th>
                            <th scope="col">Category</th>
                            <th scope="col">Date</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(event => (
                            <tr key={event._id}>
                                <td>
                                    {event.userId ? (
                                        <span className="badge" style={{ background: '#e0e7ff', color: '#4338ca' }}>
                                            {event.userId.username || 'Unknown'}
                                        </span>
                                    ) : 'Unknown'}
                                </td>
                                <td>{event.title}</td>
                                <td>
                                    <span className={`badge badge-${event.category?.toLowerCase() || 'general'}`}>
                                        {event.category || 'General'}
                                    </span>
                                </td>
                                <td>{new Date(event.date).toLocaleDateString()}</td>
                                <td>
                                    <button
                                        onClick={() => handleDelete(event._id)}
                                        className="btn btn-danger btn-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
