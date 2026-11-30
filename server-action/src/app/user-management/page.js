import { fetchUsersActions } from "@/actions";
import AddNewUser from "@/components/ui/add-new-user";




async function UserManagement() {

    const getListOfUsers = await fetchUsersActions();


    console.log(getListOfUsers);
    return ( 
        <div className="p-20 max-w-6xl">
            <div className="flex justify-between">
                <h1>User Management</h1>
                <AddNewUser />
            </div>

       
        </div>
    );
}

export default UserManagement;