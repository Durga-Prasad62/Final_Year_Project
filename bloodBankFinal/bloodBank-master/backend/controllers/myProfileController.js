const User = require('../models/users');

const myProfile_getMyProfileData = async (req,res) => {
    const myProfileData = await User.find({_id:req.token});
    res.send(myProfileData);
}

const myProfile_updateProfile = async (req,res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.token,
            {
                name: req.body.name,
                age: req.body.age,
                number: req.body.number,
                city: req.body.city,
                blood_group: req.body.blood_group,
                requirements: req.body.requirements
            },
            { new: true }
        );
        res.send(updatedUser);
    } catch (error) {
        res.status(400).send(error);
    }
}

module.exports = {
    myProfile_getMyProfileData,
    myProfile_updateProfile
}