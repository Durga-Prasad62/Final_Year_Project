import React from 'react';
import {Link} from 'react-router-dom';

export default function UserList({users}){
    return(
        <Link className="post" to={`/profile/${users._id}`} key={users._id}>            
            <img src={'http://localhost:8000/'+users.dp} alt="" height={200} width={200}/>
            <div className="mini-profile">
                <h3>{users.name}</h3>
                <p>Age: {users.age}</p>
                <p>Blood Group: {users.blood_group}</p>
                <p>City: {users.city}</p>
                <p>Type: {users.requirements}</p>
            </div>
        </Link>
    )
}