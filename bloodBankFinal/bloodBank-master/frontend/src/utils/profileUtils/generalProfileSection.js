import React, { useState } from 'react'

const GeneralProfileSection = ({userData,DPButton,handleDPchange,updateProfile}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState({
        name: userData.name,
        age: userData.age,
        number: userData.number,
        city: userData.city,
        blood_group: userData.blood_group,
        requirements: userData.requirements
    });

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        updateProfile(editedData);
        setIsEditing(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="userDetails">
            <div>
                <div className="profile-image-container">
                    <img src={'http://localhost:8000/' + userData.dp} alt="Profile" height={200} width={200} />
                    {handleDPchange && (
                        <div className="image-upload-container">
                            <input 
                                type="file" 
                                id="img" 
                                accept="image/*" 
                                style={{ display: 'none' }} 
                                disabled={DPButton} 
                                onChange={handleDPchange} 
                            />
                            <label htmlFor="img" className="Upload_Image">
                                {DPButton ? 'Uploading...' : 'Upload new image'}
                            </label>
                        </div>
                    )}
                </div>
                
                {isEditing ? (
                    <>
                        <input type="text" name="name" value={editedData.name} onChange={handleChange} />
                        <input type="number" name="age" value={editedData.age} onChange={handleChange} />
                        <input type="number" name="number" value={editedData.number} onChange={handleChange} />
                        <input type="text" name="city" value={editedData.city} onChange={handleChange} />
                        <select name="blood_group" value={editedData.blood_group} onChange={handleChange}>
                            <option value="A+">A+</option>
                            <option value="B+">B+</option>
                            <option value="AB+">AB+</option>
                            <option value="O+">O+</option>
                            <option value="A-">A-</option>
                            <option value="B-">B-</option>
                            <option value="AB-">AB-</option>
                            <option value="O-">O-</option>
                        </select>
                        <select name="requirements" value={editedData.requirements} onChange={handleChange}>
                            <option value="Donor">Donor</option>
                            <option value="Receiver">Receiver</option>
                            <option value="Both">Both</option>
                        </select>
                        <button onClick={handleSave} className="save-button">Save Changes</button>
                    </>
                ) : (
                    <>
                        <p>{userData.name}</p>
                        <p>{userData.age}</p>
                        <p>{userData.number}</p>
                        <p>{userData.city}</p>
                        <p>{userData.blood_group}</p>
                        <p>{userData.requirements}</p>
                        <button onClick={handleEdit} className="edit-button">Edit Profile</button>
                    </>
                )}
            </div>
        </div>
    )
}

export default GeneralProfileSection;
