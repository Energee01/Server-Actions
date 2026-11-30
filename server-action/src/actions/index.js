"use server";

import connectToDb from "@/database";
import User from "@/models/user";
import Joi from 'joi'

//add new user action
const AddNewUser= Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().required(),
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

        const listOfUsers = await User.find({});
        if(listOfUsers){
            return {success: true, data: JSON.parse(JSON.stringify(listOfUsers)) 
            };
        }else {
            return {
            success: false,
            message: "Some error occured! Please try again"
        }}
     } catch (error){
        console.error("fetchUsers failed:", error);
        return {
            success: false,
            message: "Some error occured! Please try again"
        }
    }
}

//edit a user action

//delete a user action