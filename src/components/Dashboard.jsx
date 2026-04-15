import UserProfile from "./UserProfile";
function Dashboard(){
    return (
        <div>
            <h2>Dashboard</h2>
            <UserProfile username="Smruti" age={22} isAdmin={true}/>
            <UserProfile username="Smruti" age={22} />
            <UserProfile username="Smruti" age={22} isAdmin={false}/>
        </div>
    );
}

export default Dashboard;
