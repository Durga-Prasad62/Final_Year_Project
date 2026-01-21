import axios from 'axios';

export function signupAction(userDetails) {
    return dispatch => {
        // Show loading state
        dispatch({ type: 'SHOW_ERROR', payload: { message: '' } });

        axios
        .post('http://localhost:8000/register', userDetails)
        .then(response => {
            console.log('Registration response:', response.data);
            const { approved, denied, token } = response.data;
            
            if (approved && token) {
                // Store the token in localStorage
                localStorage.setItem('auth-token', token);
                // Dispatch success action
                dispatch({ type: 'VALID_REGISTRATION', payload: approved });
                return true; // Return true to indicate success
            } else if (denied) {
                dispatch({ type: 'INVALID_REGISTRATION', payload: denied });
                return false;
            } else {
                dispatch({ 
                    type: 'SHOW_ERROR', 
                    payload: { message: 'Registration failed. Please try again.' }
                });
                return false;
            }
        })
        .catch(error => {
            console.error('Registration error:', error);
            const errorMessage = error.response?.data?.denied || 
                               error.response?.data?.message || 
                               'Registration failed. Please try again.';
            
            dispatch({
                type: 'SHOW_ERROR',
                payload: { message: errorMessage }
            });
            return false;
        });
    }
}

export function resetSignupAction() {
    return dispatch => dispatch({ type: 'RESET' });
}