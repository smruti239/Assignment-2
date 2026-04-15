function UserProfile({username, age, isAdmin=false}){
    return (
         <div>
            <h3>{username}</h3>
            <p>Age: {age}</p>
            <p>Admin:{isAdmin ? "Admin" : "User"}</p>
         </div>
    );
}

export default UserProfile;