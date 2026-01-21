import React, { useState } from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import './nearbyBanks.css';

function NearbyBanks() {
    const history = useHistory();
    const [searchQuery, setSearchQuery] = useState('');

    const bloodBanks = [
        {
            name: "City Central Blood Bank",
            address: "123 Main Street, Downtown",
            city: "New York",
            phone: "(212) 555-0123",
            operatingHours: "24/7",
            services: ["Whole Blood", "Plasma", "Platelets"],
            distance: "0.5 miles",
            rating: 4.8,
            reviews: 156,
            coordinates: { lat: 40.7128, lng: -74.0060 }
        },
        {
            name: "Community Blood Center",
            address: "456 Health Avenue, Medical District",
            city: "New York",
            phone: "(212) 555-0456",
            operatingHours: "Mon-Sun: 8:00 AM - 8:00 PM",
            services: ["Whole Blood", "Plasma"],
            distance: "1.2 miles",
            rating: 4.5,
            reviews: 98,
            coordinates: { lat: 40.7580, lng: -73.9855 }
        },
        {
            name: "Regional Blood Services",
            address: "789 Care Boulevard, Healthcare Complex",
            city: "New York",
            phone: "(212) 555-0789",
            operatingHours: "24/7",
            services: ["Whole Blood", "Plasma", "Platelets", "Cryoprecipitate"],
            distance: "2.1 miles",
            rating: 4.7,
            reviews: 203,
            coordinates: { lat: 40.7829, lng: -73.9654 }
        },
        {
            name: "Metropolitan Blood Bank",
            address: "321 Life Street, Medical Center",
            city: "New York",
            phone: "(212) 555-0321",
            operatingHours: "Mon-Fri: 7:00 AM - 10:00 PM",
            services: ["Whole Blood", "Plasma", "Platelets"],
            distance: "2.8 miles",
            rating: 4.6,
            reviews: 145,
            coordinates: { lat: 40.7549, lng: -73.9840 }
        }
    ];

    const filteredBanks = bloodBanks.filter(bank => 
        bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bank.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bank.city.toLowerCase().includes(searchQuery.toLowerCase())
    );

    function handleLogout() {
        localStorage.removeItem('auth-token');
        history.push('/');
    }

    if (!localStorage.getItem('auth-token')) {
        return <Redirect to='/' />;
    }

    return (
        <div className="nearby-banks">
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

            <div className="nearby-content">
                <h1>Nearby Blood Banks</h1>
                <div className="search-section">
                    <input
                        type="text"
                        placeholder="Search by name, address, or city..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="blood-banks-grid">
                    {filteredBanks.map((bank, index) => (
                        <div key={index} className="bank-card">
                            <div className="bank-header">
                                <h2>{bank.name}</h2>
                                <div className="rating">
                                    <span className="stars">★</span>
                                    <span className="rating-value">{bank.rating}</span>
                                    <span className="reviews">({bank.reviews} reviews)</span>
                                </div>
                            </div>
                            
                            <div className="bank-details">
                                <p className="address">
                                    <span className="icon">📍</span>
                                    {bank.address}, {bank.city}
                                </p>
                                <p className="distance">
                                    <span className="icon">🚶</span>
                                    {bank.distance} away
                                </p>
                                <p className="phone">
                                    <span className="icon">📞</span>
                                    {bank.phone}
                                </p>
                                <p className="hours">
                                    <span className="icon">⏰</span>
                                    {bank.operatingHours}
                                </p>
                            </div>

                            <div className="services">
                                <h3>Available Services:</h3>
                                <div className="services-list">
                                    {bank.services.map((service, serviceIndex) => (
                                        <span key={serviceIndex} className="service-tag">
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bank-actions">
                                <button 
                                    className="directions-button"
                                    onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${bank.coordinates.lat},${bank.coordinates.lng}`, '_blank')}
                                >
                                    Get Directions
                                </button>
                                <button 
                                    className="call-button"
                                    onClick={() => window.location.href = `tel:${bank.phone}`}
                                >
                                    Call Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default NearbyBanks; 