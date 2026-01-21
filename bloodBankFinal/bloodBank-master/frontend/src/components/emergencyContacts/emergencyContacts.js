import React from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import './emergencyContacts.css';

function EmergencyContacts() {
    const history = useHistory();

    const emergencyNumbers = [
        {
            category: "Emergency Services",
            numbers: [
                { name: "Emergency Ambulance", number: "911" },
                { name: "Police Emergency", number: "911" },
                { name: "Fire Emergency", number: "911" }
            ]
        },
        {
            category: "Blood Bank Helplines",
            numbers: [
                { name: "National Blood Bank Helpline", number: "1-800-HELP-BLOOD" },
                { name: "Blood Bank Emergency", number: "1-800-BLOOD-911" },
                { name: "Blood Donation Information", number: "1-800-DONATE" }
            ]
        },
        {
            category: "Medical Emergency",
            numbers: [
                { name: "Poison Control Center", number: "1-800-222-1222" },
                { name: "Medical Emergency Helpline", number: "1-800-MED-HELP" },
                { name: "24/7 Medical Advice", number: "1-800-DOC-HELP" }
            ]
        },
        {
            category: "Mental Health Support",
            numbers: [
                { name: "Crisis Helpline", number: "1-800-273-8255" },
                { name: "Mental Health Support", number: "1-800-MENTAL" },
                { name: "Suicide Prevention", number: "1-800-SUICIDE" }
            ]
        }
    ];

    function handleLogout() {
        localStorage.removeItem('auth-token');
        history.push('/');
    }

    if (!localStorage.getItem('auth-token')) {
        return <Redirect to='/' />;
    }

    return (
        <div className="emergency-contacts">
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

            <div className="emergency-content">
                <h1>Emergency Contacts</h1>
                <p className="emergency-note">In case of emergency, please call these numbers immediately. Save these numbers for quick access.</p>
                
                <div className="emergency-grid">
                    {emergencyNumbers.map((category, index) => (
                        <div key={index} className="emergency-category">
                            <h2>{category.category}</h2>
                            <div className="numbers-list">
                                {category.numbers.map((number, numIndex) => (
                                    <div key={numIndex} className="number-card">
                                        <h3>{number.name}</h3>
                                        <p className="phone-number">{number.number}</p>
                                        <button 
                                            className="call-button"
                                            onClick={() => window.location.href = `tel:${number.number}`}
                                        >
                                            Call Now
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="emergency-tips">
                    <h2>Important Tips</h2>
                    <ul>
                        <li>Save these numbers in your phone contacts for quick access</li>
                        <li>Keep a printed copy of emergency numbers in your wallet or purse</li>
                        <li>Share these numbers with family members and close friends</li>
                        <li>For life-threatening emergencies, always call 911 first</li>
                        <li>When calling emergency services, stay calm and provide clear information</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default EmergencyContacts; 