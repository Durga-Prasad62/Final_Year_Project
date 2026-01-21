import React from 'react';
import Signup from './components/signup/signup.js';
import Login from './components/login/login.js';
import Dashboard from './components/dashboard/dashboard.js';
import Profile from './components/profile/profile.js';
import MyProfile from './components/myProfile/myProfile.js';
import EmergencyContacts from './components/emergencyContacts/emergencyContacts.js';
import NearbyBanks from './components/nearbyBanks/nearbyBanks.js';
import BloodRequests from './components/bloodRequests/bloodRequests.js';
import {BrowserRouter as Router, Route} from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Route exact path="/" component={Login}/>
        <Route exact path="/login" component={Login}/>
        <Route exact path="/signup" component={Signup}/>
        <Route exact path="/dashboard" component={Dashboard}/>
        <Route exact path="/profile/:id" component={Profile}/>
        <Route exact path="/myProfile" component={MyProfile}/>
        <Route exact path="/emergencyContacts" component={EmergencyContacts}/>
        <Route exact path="/nearbyBanks" component={NearbyBanks}/>
        <Route exact path="/bloodRequests" component={BloodRequests}/>
      </Router>
    </Provider>
  );
}

export default App;
