import React, { useState, useEffect } from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import './bloodRequests.css';

function BloodRequests() {
    const history = useHistory();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        // Get requests from localStorage
        const storedRequests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
        
        // Simulate API call delay
        setTimeout(() => {
            setRequests(storedRequests);
            setLoading(false);
        }, 500);
    }, []);

    const filteredRequests = filter === 'All' 
        ? requests 
        : requests.filter(request => request.status.toLowerCase() === filter.toLowerCase());

    function handleLogout() {
        localStorage.removeItem('auth-token');
        history.push('/');
    }

    function handleCancelRequest(requestId) {
        const updatedRequests = requests.map(request => {
            if (request.id === requestId) {
                return { ...request, status: 'Cancelled' };
            }
            return request;
        });
        
        localStorage.setItem('bloodRequests', JSON.stringify(updatedRequests));
        setRequests(updatedRequests);
    }

    function handleUpdateRequest(requestId) {
        // Implement update functionality
        alert('Update functionality will be implemented soon!');
    }

    if (!localStorage.getItem('auth-token')) {
        return <Redirect to='/' />;
    }

    return (
        <div className="blood-requests">
            <div className="header">
                <div className="logo">BLOOD BANK</div>
                <div className="spacing"></div>
                <div className="links">
                    <ul>
                        <li onClick={() => history.push('/dashboard')}>Home</li>
                        <li onClick={() => history.push('/myProfile')}>Your Profile</li>
                        <li onClick={() => history.push('/bloodRequests')}>Blood Requests</li>
                        <li onClick={() => history.push('/nearbyBanks')}>Nearby Banks</li>
                        <li onClick={() => history.push('/emergencyContacts')}>Emergency Contacts</li>
                        <li onClick={handleLogout}>Log Out</li>
                    </ul>
                </div>
            </div>

            <div className="requests-content">
                <h1>Blood Request History</h1>
                
                <div className="filter-section">
                    <select 
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                        className="status-filter"
                    >
                        <option value="All">All Requests</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                {loading ? (
                    <div className="loading">Loading requests...</div>
                ) : filteredRequests.length === 0 ? (
                    <div className="no-requests">No blood requests found.</div>
                ) : (
                    <div className="requests-grid">
                        {filteredRequests.map(request => (
                            <div key={request.id} className="request-card">
                                <div className="request-header">
                                    <h2>Blood Group: {request.bloodGroup}</h2>
                                    <span className={`status ${request.status.toLowerCase()}`}>
                                        {request.status}
                                    </span>
                                </div>

                                <div className="request-details">
                                    <p>
                                        <span className="label">Amount:</span>
                                        <span className="value">{request.amount}ml</span>
                                    </p>
                                    <p>
                                        <span className="label">Date:</span>
                                        <span className="value">{request.date}</span>
                                    </p>
                                    <p>
                                        <span className="label">Donor:</span>
                                        <span className="value">{request.donor}</span>
                                    </p>
                                    <p>
                                        <span className="label">Location:</span>
                                        <span className="value">{request.location}</span>
                                    </p>
                                    <p>
                                        <span className="label">Urgency:</span>
                                        <span className={`value urgency ${request.urgency.toLowerCase()}`}>
                                            {request.urgency}
                                        </span>
                                    </p>
                                </div>

                                <div className="request-notes">
                                    <h3>Notes:</h3>
                                    <p>{request.notes}</p>
                                </div>

                                {request.status === 'Pending' && (
                                    <div className="request-actions">
                                        <button 
                                            className="cancel-button"
                                            onClick={() => handleCancelRequest(request.id)}
                                        >
                                            Cancel Request
                                        </button>
                                        <button 
                                            className="update-button"
                                            onClick={() => handleUpdateRequest(request.id)}
                                        >
                                            Update Request
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default BloodRequests; 