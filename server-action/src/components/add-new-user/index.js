'use client';
import { useContext} from "react";
import { UserContext } from "@/context";
import { addNewUserAction, editUserAction } from "@/actions";
import { AddNewUserFormControls, addNewUserFormInitialState } from "@/utils";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"



function AddNewUser() {
    const {
        openPopup,
        setOpenPopup,
        addNewUserFormData,
        setAddNewUserFormData,
        currentEditedId,
        setCurrentEditedId
    } = 
    useContext(UserContext);
    console.log(addNewUserFormData)
  

function handleSaveButtonValid(){
    return Object.keys(addNewUserFormData)
    .every(key=> addNewUserFormData[key].trim()!== '')
}

async function handleAddNewUserAction(){
    const result = currentEditedId !== null ? await editUserAction(
        currentEditedId, addNewUserFormData
    ) :
    await addNewUserAction(addNewUserFormData);
    console.log(result);
    
    if(result.success) {
        setOpenPopup(false);
        setAddNewUserFormData(addNewUserFormInitialState);
        setCurrentEditedId(null);
    }
}



    return ( 
        <div>
            <Button onClick={()=> setOpenPopup(true)}>Add New User</Button>
            <Dialog open={openPopup} onOpenChange={()=>{
                setOpenPopup(false)
                setAddNewUserFormData(addNewUserFormInitialState);
                setCurrentEditedId(null);
            }}>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>
                            {
                            currentEditedId !== null ? 'Edit User' : "Add New User"
                            }
                        </DialogTitle>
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