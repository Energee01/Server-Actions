'use client';

import { addNewUserAction } from "@/actions";
import { Button } from "../button";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";



import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AddNewUserFormControls, addNewUserFormInitialState } from "@/utils";
import { useState } from "react";


function AddNewUser() {
    const [openPopup, setOpenPopup] = useState(false);
    const [addNewUserFormData, setAddNewUserFormData] = useState(addNewUserFormInitialState);


function handleSaveButtonValid(){
    return Object.keys(addNewUserFormData).every(key=> addNewUserFormData[key].trim()!== '')
}

async function handleAddNewUserAction(){
    const result = await addNewUserAction(addNewUserFormData);
    console.log(result);
    
    if(result.success) {
        setOpenPopup(false);
        setAddNewUserFormData(addNewUserFormInitialState)
    }
}



    return ( 
        <div>
            <Button onClick={()=> setOpenPopup(true)}>Add New User</Button>
            <Dialog open={openPopup} onOpenChange={()=>{
                setOpenPopup(false)
                setAddNewUserFormData(addNewUserFormInitialState)
            }}>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Add new User</DialogTitle>
                    </DialogHeader>
                    <form action={handleAddNewUserAction} className='grid gap-4 py-4'>
                        <div>
                            {
                                AddNewUserFormControls.map(controlItem=> 
                                <div className = "mb-5" key={controlItem.name}>
                                    <Label htmlFor={controlItem.name} className="text-right">
                                      {controlItem.label}
                                    </Label>
                                    <Input 
                                        id={controlItem.name} 
                                        name={controlItem.name}
                                        placeholder={controlItem.placeholder}
                                        className="col-span-3"
                                        type={controlItem.type}
                                        value={addNewUserFormData[controlItem.name]}
                                            onChange={(event)=> setAddNewUserFormData({
                                                ...addNewUserFormData,[controlItem.name] : event.target.value,
                                            })}
                                        /> 
                        </div>)
                            }
                            </div>
                    <DialogFooter>
                            <div>
                                <Button 
                                className="disabled:opacity-55"
                                disabled={!handleSaveButtonValid()} type="submit">Save</Button>
                            </div>
                    </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

export default AddNewUser;