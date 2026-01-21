const jwt = require('jsonwebtoken');
const User = require('../models/users');
const loginValidationSchema = require('../validationSchemas/loginValidation')
const registrationValidationSchema = require('../validationSchemas/registrationValidation')

const auth_register = async(req,res) => {
    try {
        //Validate the user input
        const {error} = registrationValidationSchema.validate(req.body);
        if(error) return res.json({denied:error.details[0].message});

        const numberInString = (req.body.number).toString();
        let element = '';
        let element1;
        //removing the first zero from number
        for (let index = 1; index < numberInString.length; index++) {
            element = element + numberInString[index];
        }

        element1 = parseInt(element);

        // Check for duplicate number
        const numberExists = await User.findOne({number:element1});
        if(numberExists){
            return res.json({denied:'The Number is already in use please, try again with an other number'});
        }

        const user = new User({
            name: req.body.name,
            age: req.body.age,
            number: req.body.number,
            password: req.body.password,
            city: req.body.city,
            blood_group: req.body.blood_group,
            requirements: req.body.requirements,
        });

        const savedUser = await user.save();
        
        // Generate token
        const token = jwt.sign({_id: savedUser._id}, process.env.passWord);
        
        // Send success response with token
        return res.json({
            approved: 'You have been successfully registered',
            token: token
        });
    } catch(err) {
        console.error('Registration error:', err);
        return res.status(500).json({
            denied: 'Registration failed. Please try again.'
        });
    }
}

const auth_login = async (req,res) => {
    try {
        //validate for the user login data 
        const {error} = loginValidationSchema.validate(req.body);
        if(error){ 
            return res.json({denied:error.details[0].message});
        }

        //check if the number exists
        const userData = await User.findOne({number:req.body.number});

        if(!userData){
            return res.json({denied:'The Number you entered is not registered'});
        }

        //check for the corresponding password for the found number
        const correctPassword = userData.password === req.body.password;
        if(!correctPassword){
            return res.json({denied:'Incorrect password'});
        }

        //send the json web token to the user
        const token = jwt.sign({_id:userData._id}, process.env.passWord);
        return res.json({
            approved: 'Login successful',
            token: token
        });
    } catch(err) {
        console.error('Login error:', err);
        return res.status(500).json({
            denied: 'Login failed. Please try again.'
        });
    }
}

module.exports = {
    auth_login,
    auth_register,
}