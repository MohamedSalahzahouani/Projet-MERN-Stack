import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const { user, logout } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            const token = localStorage.getItem('token');
            axios.get('http://localhost:4000/events', {
                headers: { 'auth-token': token }
            })
                .then(response => {
                    setEvents(response.data);
                    setFilteredEvents(response.data);
                })
                .catch(error => {
                    console.error('Error fetching events:', error);
                });
        }
    }, [user]);

    useEffect(() => {
        let result = events;

        // Filter by category
        if (selectedCategory !== 'All') {
            result = result.filter(event => event.category === selectedCategory);
        }

        // Filter by search term
        if (searchTerm) {
            result = result.filter(event =>
                event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.location.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredEvents(result);
    }, [searchTerm, selectedCategory, events]);

    return (
        <div className="container">
            <nav className="navbar">
                <h4>Event Manager</h4>
                <div className="nav-actions">
                    {user ? (
                        <>
                            <span style={{ display: 'flex', alignItems: 'center', fontWeight: '600', color: 'var(--primary-color)' }}>
                                Hello, {user.username}
                            </span>
                            <Link className="btn btn-primary" to={user.role === 'admin' ? "/admin-dashboard" : "/dashboard"}>
                                {user.role === 'admin' ? "Admin Dashboard" : "Dashboard"}
                            </Link>
                            <button className="btn btn-danger" onClick={logout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="btn btn-outline" to="/login">
                                Login
                            </Link>
                            <Link className="btn btn-primary" to="/register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            {/* Search and Filter Section */}
            <div className="search-filter-container" style={{ marginBottom: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    placeholder="Search events..."
                    className="form-control"
                    style={{ flex: 2 }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    className="form-control"
                    style={{ flex: 1 }}
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="General">General</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Urgent">Urgent</option>
                </select>
            </div>

            <div className="event-grid">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map(event => {
                        const date = new Date(event.date);
                        const day = date.getDate();
                        const month = date.toLocaleString('default', { month: 'short' });

                        return (
                            <div className="event-card" key={event._id}>
                                <div className="event-date-badge">
                                    <span className="event-date-day">{day}</span>
                                    <span className="event-date-month">{month}</span>
                                </div>

                                <div style={{ marginTop: '10px' }}>
                                    <span className={`badge badge-${event.category?.toLowerCase() || 'general'}`}
                                        style={{
                                            fontSize: '0.8rem',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            background: '#eee',
                                            color: '#555'
                                        }}>
                                        {event.category || 'General'}
                                    </span>
                                </div>

                                <h3 className="event-title">{event.title}</h3>

                                <div className="event-location">
                                    <span>📍 {event.location}</span>
                                </div>

                                <p className="event-description">
                                    {event.description.length > 100
                                        ? event.description.substring(0, 100) + '...'
                                        : event.description}
                                </p>

                                <div className="event-actions">
                                    <Link className="btn btn-outline btn-sm" to={`/update/${event._id}`}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#888' }}>
                        <h3>No events found matching your criteria.</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
