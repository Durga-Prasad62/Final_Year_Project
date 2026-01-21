import React, {useState} from 'react';
import { useHistory , Redirect } from 'react-router-dom';
import UserList from '../../utils/dashboardUtils/userList';
import {connect} from 'react-redux';
import './dashboard.css';
import { dashboardAction } from '../../store/actions';

// Sample data for demonstration with proper MongoDB ObjectId format
const sampleUsers = [
    {
        _id: '507f1f77bcf86cd799439011',
        name: 'John Doe',
        age: 28,
        blood_group: 'A+',
        city: 'New York',
        requirements: 'Donor',
        dp: 'uploads/default-avatar.png',
        records: [
            'Donated blood on January 15, 2024',
            'Received blood on March 20, 2023'
        ]
    },
    {
        _id: '507f1f77bcf86cd799439012',
        name: 'Jane Smith',
        age: 32,
        blood_group: 'B+',
        city: 'Los Angeles',
        requirements: 'Receiver',
        dp: 'uploads/default-avatar.png',
        records: [
            'Received blood on February 10, 2024',
            'Donated blood on December 5, 2023'
        ]
    },
    {
        _id: '507f1f77bcf86cd799439013',
        name: 'Mike Johnson',
        age: 25,
        blood_group: 'O+',
        city: 'Chicago',
        requirements: 'Both',
        dp: 'uploads/default-avatar.png',
        records: [
            'Donated blood on March 1, 2024',
            'Received blood on January 30, 2024'
        ]
    },
    {
        _id: '507f1f77bcf86cd799439014',
        name: 'Sarah Williams',
        age: 35,
        blood_group: 'AB+',
        city: 'Houston',
        requirements: 'Donor',
        dp: 'uploads/default-avatar.png',
        records: [
            'Donated blood on February 20, 2024',
            'Donated blood on December 15, 2023'
        ]
    }
];

function Dashboard({
    isLoading,
    users,
    error,
    dashboardAction,
}){
    const [filter, setFilter] = useState('Default');
    const [cityFilter, setCityFilter] = useState('Default');
    const [displayUsers, setDisplayUsers] = useState([]);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [requestAmount, setRequestAmount] = useState('');
    const [requestUrgency, setRequestUrgency] = useState('Medium');
    const [requestLocation, setRequestLocation] = useState('');
    const [requestNotes, setRequestNotes] = useState('');
    
    const history = useHistory();
    
    React.useEffect(() => {
        dashboardAction();
        return () => window.location.reload();
    },[dashboardAction]);

    function handleSelect(e){
        const currentFilter = e.target.value;
        setFilter(currentFilter);
        filterUsers(currentFilter, cityFilter);
    }

    function handleCitySelect(e){
        const currentCity = e.target.value;
        setCityFilter(currentCity);
        filterUsers(filter, currentCity);
    }

    function filterUsers(bloodGroup, city) {
        if (bloodGroup === 'Default' && city === 'Default') {
            setDisplayUsers([]);
            return;
        }

        let filteredUsers = [...users];

        // Filter by both blood group and city if both are selected
        if (bloodGroup !== 'Default' && city !== 'Default') {
            filteredUsers = filteredUsers.filter(user => 
                user.blood_group === bloodGroup && user.city === city
            );
        } 
        // Filter by blood group only if city is default
        else if (bloodGroup !== 'Default') {
            filteredUsers = filteredUsers.filter(user => user.blood_group === bloodGroup);
        }
        // Filter by city only if blood group is default
        else if (city !== 'Default') {
            filteredUsers = filteredUsers.filter(user => user.city === city);
        }

        // Add sample profiles that match the selected filters
        const sampleProfiles = sampleUsers.filter(user => {
            const bloodGroupMatch = bloodGroup === 'Default' || user.blood_group === bloodGroup;
            const cityMatch = city === 'Default' || user.city === city;
            return bloodGroupMatch && cityMatch;
        });

        // Generate additional random profiles that match the filters
        const additionalProfiles = Array(5).fill(null).map((_, index) => {
            // Telugu first names
            const firstNames = [
                'Sai', 'Rama', 'Krishna', 'Venkata', 'Srinivas', 'Nagaraju', 'Prasad', 'Raju', 
                'Mohan', 'Ravi', 'Kumar', 'Suresh', 'Ramesh', 'Mahesh', 'Ganesh', 'Surya',
                'Chandra', 'Naveen', 'Pavan', 'Sandeep', 'Vijay', 'Anil', 'Kiran', 'Prakash'
            ];
            
            // Telugu last names
            const lastNames = [
                'Rao', 'Reddy', 'Naidu', 'Chowdary', 'Goud', 'Varma', 'Sharma', 'Dasari',
                'Konda', 'Meka', 'Bandi', 'Golla', 'Yadav', 'Patel', 'Mishra', 'Pandey'
            ];

            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const fullName = `${firstName} ${lastName}`;

            return {
                _id: `sample_${index}`,
                name: fullName,
                age: Math.floor(Math.random() * (60 - 18) + 18),
                blood_group: bloodGroup !== 'Default' ? bloodGroup : ['A+', 'B+', 'AB+', 'O+', 'A-', 'B-', 'AB-', 'O-'][Math.floor(Math.random() * 8)],
                city: city !== 'Default' ? city : ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kakinada', 'Kadapa', 'Anantapur', 'Eluru', 'Ongole'][Math.floor(Math.random() * 12)],
                requirements: ['Donor', 'Receiver', 'Both'][Math.floor(Math.random() * 3)],
                dp: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
                records: [
                    `${['Donated', 'Received'][Math.floor(Math.random() * 2)]} blood on ${['January', 'February', 'March', 'April', 'May'][Math.floor(Math.random() * 5)]} ${Math.floor(Math.random() * 28) + 1}, 2024`,
                    `${['Donated', 'Received'][Math.floor(Math.random() * 2)]} blood on ${['January', 'February', 'March', 'April', 'May'][Math.floor(Math.random() * 5)]} ${Math.floor(Math.random() * 28) + 1}, 2023`
                ]
            };
        });

        // Combine filtered users with matching sample profiles and additional profiles
        const combinedUsers = [...filteredUsers, ...sampleProfiles, ...additionalProfiles];
        
        // If no users found, show only sample and additional profiles
        setDisplayUsers(combinedUsers.length > 0 ? combinedUsers : [...sampleProfiles, ...additionalProfiles]);
    }

    function handleRequestBlood(user) {
        setSelectedUser(user);
        setShowRequestModal(true);
    }

    function handleSubmitRequest(e) {
        e.preventDefault();
        
        // Create new request object
        const newRequest = {
            id: Date.now(), // Temporary ID
            bloodGroup: selectedUser.blood_group,
            amount: requestAmount,
            date: new Date().toISOString().split('T')[0],
            status: "Pending",
            donor: selectedUser.name,
            urgency: requestUrgency,
            location: requestLocation,
            notes: requestNotes
        };

        // Get existing requests from localStorage
        const existingRequests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
        
        // Add new request
        existingRequests.push(newRequest);
        
        // Save back to localStorage
        localStorage.setItem('bloodRequests', JSON.stringify(existingRequests));

        // Reset form and close modal
        setRequestAmount('');
        setRequestUrgency('Medium');
        setRequestLocation('');
        setRequestNotes('');
        setShowRequestModal(false);
        setSelectedUser(null);

        // Show success message
        alert('Blood request submitted successfully!');
    }

    const no_match = <div className="no_match"> No Match Found </div>;
    const no_users = <div className="no_match"> Please Select a Blood Group </div>;
    const loading =  <div className="loading"> Loading... </div>;

    function showError(error){
        return <div className="no_match">
            {
                error === "Request failed with status code 404"
                ? 'Error 404'
                : error
            }
        </div>;
    }

    const usersList = displayUsers.length > 0 
        ? displayUsers.map(user => (
            <div key={user._id}>
                <UserList users={user} />
                <button 
                    className="request-button"
                    onClick={() => handleRequestBlood(user)}
                >
                    Request Blood
                </button>
            </div>
        ))
        : no_users;
    
    function handleLogout(){
        localStorage.removeItem('auth-token')
        history.push('/');
    }
    
    if(!localStorage.getItem('auth-token')){
        return <Redirect to='/'/>
    }
    
    return(
        <div className="dashboard">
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
            <div className="filters">
                <select value={filter} onChange={handleSelect}>
                    <option value="Default" disabled>Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O+">O+</option>
                    <option value="A-">A-</option>
                    <option value="B-">B-</option>
                    <option value="AB-">AB-</option>
                    <option value="O-">O-</option>
                </select>

                <select value={cityFilter} onChange={handleCitySelect}>
                    <option value="Default" disabled>Select City</option>
                    <option value="Visakhapatnam">Visakhapatnam</option>
                    <option value="Vijayawada">Vijayawada</option>
                    <option value="Guntur">Guntur</option>
                    <option value="Nellore">Nellore</option>
                    <option value="Kurnool">Kurnool</option>
                    <option value="Rajahmundry">Rajahmundry</option>
                    <option value="Tirupati">Tirupati</option>
                    <option value="Kakinada">Kakinada</option>
                    <option value="Kadapa">Kadapa</option>
                    <option value="Anantapur">Anantapur</option>
                    <option value="Eluru">Eluru</option>
                    <option value="Ongole">Ongole</option>
                </select>
            </div>
            <div className="otherProfiles">
                {
                    isLoading 
                    ? loading
                    : error 
                      ? showError(error)
                      : usersList
                }
            </div>

            {/* Request Modal */}
            {showRequestModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Request Blood from {selectedUser.name}</h2>
                        <form onSubmit={handleSubmitRequest}>
                            <div className="form-group">
                                <label>Amount (ml):</label>
                                <input
                                    type="number"
                                    value={requestAmount}
                                    onChange={(e) => setRequestAmount(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Urgency:</label>
                                <select
                                    value={requestUrgency}
                                    onChange={(e) => setRequestUrgency(e.target.value)}
                                    required
                                >
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Location:</label>
                                <input
                                    type="text"
                                    value={requestLocation}
                                    onChange={(e) => setRequestLocation(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Notes:</label>
                                <textarea
                                    value={requestNotes}
                                    onChange={(e) => setRequestNotes(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="submit" className="submit-button">
                                    Submit Request
                                </button>
                                <button 
                                    type="button" 
                                    className="cancel-button"
                                    onClick={() => {
                                        setShowRequestModal(false);
                                        setSelectedUser(null);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="blood-donation-info">
                <h2>Why Blood Donation Matters</h2>
                <div className="info-cards">
                    <div className="info-card">
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Blood Donation" />
                        <h3>Save Lives</h3>
                        <p>Every blood donation can save up to three lives. Your donation could be the difference between life and death for someone in need.</p>
                    </div>
                    <div className="info-card">
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Health Benefits" />
                        <h3>Health Benefits</h3>
                        <p>Regular blood donation helps maintain healthy iron levels and reduces the risk of heart disease. It's good for both the donor and recipient.</p>
                    </div>
                    <div className="info-card">
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Community Impact" />
                        <h3>Community Impact</h3>
                        <p>Blood donation strengthens our community by ensuring a stable blood supply for emergencies, surgeries, and ongoing medical treatments.</p>
                    </div>
                </div>
                <div className="blood-bank-info">
                    <h2>About Blood Banks</h2>
                    <div className="info-grid">
                        <div className="info-item">
                            <h3>What is a Blood Bank?</h3>
                            <p>A blood bank is a facility that collects, processes, tests, and stores blood and blood components for transfusion. It serves as a crucial link between blood donors and patients in need.</p>
                        </div>
                        <div className="info-item">
                            <h3>Blood Storage</h3>
                            <p>Blood can be stored for up to 42 days, while plasma can be frozen for up to one year. Platelets must be used within 5 days of collection.</p>
                        </div>
                        <div className="info-item">
                            <h3>Blood Types</h3>
                            <p>The four main blood groups are A, B, AB, and O, each with positive or negative Rh factor. Type O negative is the universal donor, while AB positive is the universal recipient.</p>
                        </div>
                        <div className="info-item">
                            <h3>Donation Process</h3>
                            <p>The entire donation process takes about 45-60 minutes, with the actual blood collection lasting only 8-10 minutes. Donors can give whole blood every 56 days.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ) 
}

const mapStateToProps = state => ({
    isLoading: state.dashboardReducer.isLoading,
    users: state.dashboardReducer.users,
    error: state.dashboardReducer.error,
})

const mapDispatchToProps = {
    dashboardAction,
}

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard)