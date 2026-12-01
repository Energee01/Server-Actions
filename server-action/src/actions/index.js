"use server";

import connectToDb from "@/database";
import User from "@/models/user";
import Joi from 'joi'
import { revalidatePath } from "next/cache";

//add new user action
const AddNewUser= Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    address: Joi.string().required(),    
})

export async function addNewUserAction(formData){
    try{
      await connectToDb();
      // connecting to the Db

      const {firstName, lastName, email, address } = formData;

      const {error} =AddNewUser.validate({
        firstName, lastName, email, address 
      })

      if(error){
        return ({
            success: false,
            message: error.details[0].message
        })
      }

      const newlyCreatedUser = await User.create(formData);
      if(newlyCreatedUser) {
        revalidatePath("/user-management")
        return ({
            success: true,
            message: 'User Added Successfully'
        })
      } else {
        return ({
            success: false,
            message: 'Something went wrong! Please try again'
        })
      }
      
      

    }catch(error){
        console.log(error);
        return {
            success: false,
            message: 'Some error occurred! Please try again'
        }
    }
}
//fetch users actions

export async function fetchUsersActions(){
    try{
        await connectToDb();

        const listOfUsers = await User.find({}).lean();
        //.lean returns plain objects instead of full documents
        if(listOfUsers){
            return {success: true, data: JSON.parse(JSON.stringify(listOfUsers)) 
            };
        }
     } catch (error){
        console.error("fetchUsers failed:", error);
        return {
            success: false,
            message: "Some error occurred! Please try again"
        }
    }
}

const EditUser= Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    address: Joi.string().required(),    
})

//edit a user action
export async function editUserAction(currentUserId, formData){
    try{
        await connectToDb()

        const { firstName, lastName, email, address } = formData;

       const {error} =EditUser.validate({
        firstName, lastName, email, address 
      })
      if(error){
        return ({
            success: false,
            message: error.details[0].message
        })
      }


        const editUser= await User.findOneAndUpdate({
            _id: currentUserId,
        },{
            firstName,
            email,
            lastName,
            address
        }, {
            new: true
        })
        if(editUser){
            revalidatePath("/user-management")
            return{
                success: true,
                message: "User Edited Successfully"
            }
        }




    }catch(error){
        console.error("Editing user failed", error);
            return{
                success: false,
                message: "Something went wrong! Please try again"
            }
        }
    }


//delete a user action
export async function deleteUsersAction(currentUserId){
    try{
        await connectToDb()

        const deleteUsers = await User.findByIdAndDelete(currentUserId);
        if(deleteUsers){
            revalidatePath("/user-management")
            return {
                success: true,
                message: "User Deleted successfully"
            }
        }

    }catch(error){
        console.error("DeletingUsers failed", error)
        return {
            success: false,
            message: "Some error occurred! Please try again"
        }
    }
}