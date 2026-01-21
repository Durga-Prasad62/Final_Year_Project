import React, { useState, useEffect } from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import { connect } from 'react-redux';
import './donationHistory.css';

function DonationHistory({ user }) {
    const [donations, setDonations] = useState([]);
    const [receipts, setReceipts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('All');
    const history = useHistory();

    useEffect(() => {
        // Simulated donation history data with Andhra Pradesh specific information
        const mockDonations = [
            {
                id: 1,
                date: '2024-03-15',
                type: 'Whole Blood',
                amount: '450ml',
                location: 'Apollo Hospitals, Visakhapatnam',
                status: 'Completed',
                recipient: 'Sai Reddy (A+)',
                bloodGroup: 'A+',
                hospital: 'Apollo Hospitals',
                city: 'Visakhapatnam'
            },
            {
                id: 2,
                date: '2024-02-20',
                type: 'Plasma',
                amount: '200ml',
                location: 'KIMS Hospital, Vijayawada',
                status: 'Completed',
                recipient: 'Rama Rao (AB+)',
                bloodGroup: 'AB+',
                hospital: 'KIMS Hospital',
                city: 'Vijayawada'
            },
            {
                id: 3,
                date: '2024-01-10',
                type: 'Platelets',
                amount: '1 Unit',
                location: 'Rainbow Hospitals, Guntur',
                status: 'Completed',
                recipient: 'Krishna Naidu (O+)',
                bloodGroup: 'O+',
                hospital: 'Rainbow Hospitals',
                city: 'Guntur'
            },
            {
                id: 4,
                date: '2023-12-05',
                type: 'Whole Blood',
                amount: '450ml',
                location: 'Narayana Hospital, Nellore',
                status: 'Completed',
                recipient: 'Venkata Chowdary (B+)',
                bloodGroup: 'B+',
                hospital: 'Narayana Hospital',
                city: 'Nellore'
            },
            {
                id: 5,
                date: '2023-11-15',
                type: 'Whole Blood',
                amount: '450ml',
                location: 'Care Hospital, Tirupati',
                status: 'Completed',
                recipient: 'Srinivas Goud (A-)',
                bloodGroup: 'A-',
                hospital: 'Care Hospital',
                city: 'Tirupati'
            }
        ];

        const mockReceipts = [
            {
                id: 1,
                date: '2024-03-01',
                type: 'Whole Blood',
                amount: '450ml',
                location: 'Apollo Hospitals, Visakhapatnam',
                status: 'Completed',
                donor: 'Nagaraju Varma (A+)',
                bloodGroup: 'A+',
                hospital: 'Apollo Hospitals',
                city: 'Visakhapatnam'
            },
            {
                id: 2,
                date: '2024-02-15',
                type: 'Plasma',
                amount: '200ml',
                location: 'KIMS Hospital, Vijayawada',
                status: 'Completed',
                donor: 'Prasad Dasari (AB+)',
                bloodGroup: 'AB+',
                hospital: 'KIMS Hospital',
                city: 'Vijayawada'
            },
            {
                id: 3,
                date: '2024-01-20',
                type: 'Whole Blood',
                amount: '450ml',
                location: 'Rainbow Hospitals, Guntur',
                status: 'Completed',
                donor: 'Raju Konda (O+)',
                bloodGroup: 'O+',
                hospital: 'Rainbow Hospitals',
                city: 'Guntur'
            }
        ];

        // Simulate API call
        setTimeout(() => {
            setDonations(mockDonations);
            setReceipts(mockReceipts);
            setLoading(false);
        }, 1000);
    }, []);

    function handleLogout() {
        localStorage.removeItem('auth-token');
        history.push('/');
    }

    function handleFilterChange(e) {
        setFilter(e.target.value);
    }

    const filteredDonations = filter === 'All' 
        ? donations 
        : donations.filter(donation => donation.status === filter);

    const filteredReceipts = filter === 'All' 
        ? receipts 
        : receipts.filter(receipt => receipt.status === filter);

    if (!localStorage.getItem('auth-token')) {
        return <Redirect to='/' />;
    }

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="donation-history">
            <div className="header">
                <div className="logo">BLOOD BANK</div>
                <div className="spacing"></div>
                <div className="links">
                    <ul>
                        <li onClick={() => history.push('/dashboard')}>Home</li>
                        <li onClick={() => history.push('/myProfile')}>Your Profile</li>
                        <li onClick={() => history.push('/donationHistory')}>Donation History</li>
                        <li onClick={() => history.push('/bloodRequests')}>Blood Requests</li>
                        <li onClick={() => history.push('/nearbyBanks')}>Nearby Banks</li>
                        <li onClick={() => history.push('/emergencyContacts')}>Emergency Contacts</li>
                        <li onClick={handleLogout}>Log Out</li>
                    </ul>
                </div>
            </div>

            <div className="history-container">
                <div className="filter-section">
                    <select value={filter} onChange={handleFilterChange}>
                        <option value="All">All Records</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                <div className="history-section">
                    <h2>Your Donations</h2>
                    <div className="history-grid">
                        {filteredDonations.length > 0 ? (
                            filteredDonations.map(donation => (
                                <div key={donation.id} className="history-card">
                                    <div className="card-header">
                                        <h3>{donation.type}</h3>
                                        <span className={`status ${donation.status.toLowerCase()}`}>
                                            {donation.status}
                                        </span>
                                    </div>
                                    <div className="card-content">
                                        <p><strong>Date:</strong> {donation.date}</p>
                                        <p><strong>Amount:</strong> {donation.amount}</p>
                                        <p><strong>Location:</strong> {donation.location}</p>
                                        <p><strong>Recipient:</strong> {donation.recipient}</p>
                                        <p><strong>Blood Group:</strong> {donation.bloodGroup}</p>
                                        <p><strong>City:</strong> {donation.city}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-records">No donation records found</div>
                        )}
                    </div>
                </div>

                <div className="history-section">
                    <h2>Blood Receipts</h2>
                    <div className="history-grid">
                        {filteredReceipts.length > 0 ? (
                            filteredReceipts.map(receipt => (
                                <div key={receipt.id} className="history-card">
                                    <div className="card-header">
                                        <h3>{receipt.type}</h3>
                                        <span className={`status ${receipt.status.toLowerCase()}`}>
                                            {receipt.status}
                                        </span>
                                    </div>
                                    <div className="card-content">
                                        <p><strong>Date:</strong> {receipt.date}</p>
                                        <p><strong>Amount:</strong> {receipt.amount}</p>
                                        <p><strong>Location:</strong> {receipt.location}</p>
                                        <p><strong>Donor:</strong> {receipt.donor}</p>
                                        <p><strong>Blood Group:</strong> {receipt.bloodGroup}</p>
                                        <p><strong>City:</strong> {receipt.city}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-records">No receipt records found</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const mapStateToProps = state => ({
    user: state.authReducer.user
});

export default connect(mapStateToProps)(DonationHistory); 