'use client';


import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { deleteUsersAction } from "@/actions";
import { useContext } from "react";
import { UserContext } from "@/context";


async function handleDelete(getCurrentUserId){
        const result = await deleteUsersAction(getCurrentUserId, "/user-management")

        console.log(result)
    }
function SingleUserCard({user}) {

    const { setOpenPopup, setAddNewUserFormData, setCurrentEditedId} = 
    useContext(UserContext);


    function handleEdit(getCurrentUserId){
        setOpenPopup(true);
        setAddNewUserFormData({
            firstName: getCurrentUserId?.firstName,
            lastName: getCurrentUserId?.lastName,
            email: getCurrentUserId?.email,
            address: getCurrentUserId?.address
        })
        setCurrentEditedId(getCurrentUserId?._id)
    }


 

    return (
        <Card>
            <CardHeader>
                <CardTitle>{user?.firstName}{user?.lastName}</CardTitle>
                <CardDescription>{user?.email}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>{user?.address}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button onClick={()=>handleEdit(user)}>Edit</Button>
                <Button onClick={()=>handleDelete(user?._id)}>Delete</Button>
            </CardFooter>
        </Card>
                )
    

}

export default SingleUserCard;