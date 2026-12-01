"use client"

import { addNewUserFormInitialState } from "@/utils";
import { createContext, useMemo, useState} from "react"


export const UserContext = createContext(null);


export default function UserState({children}){
    const [openPopup, setOpenPopup] = useState(false);
    const [addNewUserFormData, setAddNewUserFormData] = useState(
        addNewUserFormInitialState
    );

    const [currentEditedId, setCurrentEditedId] = useState(null);

    const value =useMemo(
        () => ({  
            openPopup, setOpenPopup, 
            addNewUserFormData, setAddNewUserFormData,
            currentEditedId, setCurrentEditedId,
        }), [openPopup, addNewUserFormData, currentEditedId]
    )


    return<UserContext.Provider value={value}>{children}
    </UserContext.Provider>
}