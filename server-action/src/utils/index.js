export const AddNewUserFormControls = [
    {
        name: 'firstName',
        label: 'First Name',
        placeholder : 'Enter your first name',
        type: 'input'
    },

    {
        name: 'lastName',
        label: 'Last Name',
        placeholder : 'Enter your last name',
        type: 'input'
    },

    {
        name: 'email',
        label: 'Email',
        placeholder : 'Enter your email',
        type: 'email'
    },

    {
        name: 'address',
        label: 'Address',
        placeholder : 'Enter your Address',
        type: 'input'
    },

];


export const addNewUserFormInitialState = {
    firstName : '',
    lastName: '',
    email: '',
    address: '',
}