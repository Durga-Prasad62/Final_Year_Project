import React, { useState, useEffect } from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import { connect } from 'react-redux';
import { signupAction, resetSignupAction } from '../../store/actions';
import './signup.css';

function Signup(props) {
    const history = useHistory();
    
    const {
        signupAction,
        resetSignupAction,
        approved,
        denied,
        error,
    } = props;

    const [userDetails, setUserDetails] = useState({
        name: '',
        age: '',
        number: '',
        password: '',
        city: '',
        blood_group: 'Default',
        requirements: 'Default',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Special handling for phone number
        if (name === 'number') {
            const digitsOnly = value.replace(/\D/g, '');
            const formattedNumber = digitsOnly.startsWith('0') ? digitsOnly : '0' + digitsOnly;
            const truncatedNumber = formattedNumber.slice(0, 11);
            
            setUserDetails(prev => ({
                ...prev,
                [name]: truncatedNumber
            }));
        } else {
            setUserDetails(prev => ({
                ...prev,
                [name]: value
            }));
        }

        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    }

    useEffect(() => {
        resetSignupAction();
        setIsSubmitting(false);
    }, [denied, error, resetSignupAction]);

    useEffect(() => {
        if(denied) {
            setFormErrors(prev => ({
                ...prev,
                submit: denied
            }));
            setIsSubmitting(false);
        }

        if(error) {
            setFormErrors(prev => ({
                ...prev,
                submit: error
            }));
            setIsSubmitting(false);
        }
    }, [denied, error]);

    useEffect(() => {
        if(approved) {
            // Redirect to dashboard after successful registration
            history.push('/dashboard');
        }
    }, [approved, history]);

    if(localStorage.getItem('auth-token')) {
        return <Redirect to='/dashboard' />;
    }
    
    const validateForm = () => {
        const errors = {};
        
        if (!userDetails.name.trim()) {
            errors.name = 'Name is required';
        }

        if (!userDetails.age || isNaN(userDetails.age) || userDetails.age < 18 || userDetails.age > 100) {
            errors.age = 'Please enter a valid age (18-100)';
        }

        if (!userDetails.number || userDetails.number.length !== 11) {
            errors.number = 'Phone number must be 11 digits and start with 0';
        }

        if (!userDetails.password || userDetails.password.length < 6) {
            errors.password = 'Password must be at least 6 characters long';
        }

        if (!userDetails.city.trim()) {
            errors.city = 'City is required';
        }

        if (userDetails.blood_group === 'Default') {
            errors.blood_group = 'Please select your blood group';
        }

        if (userDetails.requirements === 'Default') {
            errors.requirements = 'Please select your requirements';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        try {
            setIsSubmitting(true);
            const success = await signupAction(userDetails);
            
            if (success) {
                // If registration was successful, the useEffect will handle the redirect
                console.log('Registration successful, redirecting to dashboard...');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setFormErrors(prev => ({
                ...prev,
                submit: 'Registration failed. Please try again.'
            }));
            setIsSubmitting(false);
        }
    }

    return (
        <div className="signup-container">
            <div className="signup-card">
                <div className="signup-header">
                    <h1>Blood Bank Registration</h1>
                    <p>Join our community of blood donors and recipients</p>
                </div>
                
                <form onSubmit={handleSubmit} className="signup-form">
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={userDetails.name}
                            onChange={handleChange}
                            className={formErrors.name ? 'error' : ''}
                            placeholder="Enter your full name"
                        />
                        {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="age">Age</label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            value={userDetails.age}
                            onChange={handleChange}
                            className={formErrors.age ? 'error' : ''}
                            placeholder="Enter your age"
                            min="18"
                            max="100"
                        />
                        {formErrors.age && <span className="error-message">{formErrors.age}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="number">Phone Number</label>
                        <input
                            type="text"
                            id="number"
                            name="number"
                            value={userDetails.number}
                            onChange={handleChange}
                            className={formErrors.number ? 'error' : ''}
                            placeholder="Enter 11-digit phone number"
                            pattern="[0-9]{11}"
                            maxLength="11"
                        />
                        {formErrors.number && <span className="error-message">{formErrors.number}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={userDetails.password}
                            onChange={handleChange}
                            className={formErrors.password ? 'error' : ''}
                            placeholder="Enter your password"
                        />
                        {formErrors.password && <span className="error-message">{formErrors.password}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="city">City</label>
                        <input
                            type="text"
                            id="city"
                            name="city"
                            value={userDetails.city}
                            onChange={handleChange}
                            className={formErrors.city ? 'error' : ''}
                            placeholder="Enter your city"
                        />
                        {formErrors.city && <span className="error-message">{formErrors.city}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="blood_group">Blood Group</label>
                        <select
                            id="blood_group"
                            name="blood_group"
                            value={userDetails.blood_group}
                            onChange={handleChange}
                            className={formErrors.blood_group ? 'error' : ''}
                        >
                            <option value="Default" disabled>Select your blood group</option>
                            <option value="A+">A+</option>
                            <option value="B+">B+</option>
                            <option value="AB+">AB+</option>
                            <option value="O+">O+</option>
                            <option value="A-">A-</option>
                            <option value="B-">B-</option>
                            <option value="AB-">AB-</option>
                            <option value="O-">O-</option>
                        </select>
                        {formErrors.blood_group && <span className="error-message">{formErrors.blood_group}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="requirements">Requirements</label>
                        <select
                            id="requirements"
                            name="requirements"
                            value={userDetails.requirements}
                            onChange={handleChange}
                            className={formErrors.requirements ? 'error' : ''}
                        >
                            <option value="Default" disabled>Select your requirements</option>
                            <option value="Donor">Donor</option>
                            <option value="Receiver">Receiver</option>
                            <option value="Both">Both</option>
                        </select>
                        {formErrors.requirements && <span className="error-message">{formErrors.requirements}</span>}
                    </div>

                    {formErrors.submit && (
                        <div className="submit-error">
                            {formErrors.submit}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Registering...' : 'Register'}
                    </button>

                    <div className="login-link">
                        Already have an account?{' '}
                        <span onClick={() => history.push('/login')}>Login here</span>
                    </div>
                </form>
            </div>
        </div>
    );
}

const mapStateToProps = state => ({
    approved: state.signupReducer.approved,
    error: state.signupReducer.error,
    denied: state.signupReducer.denied,
});

const mapDispatchToProps = {
    signupAction,
    resetSignupAction
};

export default connect(mapStateToProps, mapDispatchToProps)(Signup);