import UserForm from "./UserForm";
import UsersTable from "./UsersTable";
const users =[
   { id:1,
    name:'chathura',
   },
   {
    id:2,
    name:'kamal',

   }
];

const Users = () =>{
    return(
        <box>
        <UserForm /> 
        <UsersTable />
        </box>
    );
}

export default Users;