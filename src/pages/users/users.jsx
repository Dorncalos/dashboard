import DataTable from '../../components/usersDataTable/usersDataTable'
import { userRows } from '../../data';
import './users.scss'
import AddUser from '../../modals/addUser'
import {useState} from 'react'

 const columns = [
        { field: 'id', headerName: 'ID', width: 50 },
        { 
            field: 'image', 
            headerName: 'Image', 
            width: 80,
            type: 'string',
            renderCell: (params) => {
                return <img className="avatar" src={params.row.image || '/noavatar.png'} alt=""/>
                }
        },
        {
            field: 'firstName',
            headerName: 'First Name',
            width: 110,
            type: 'string',
        },
        {
            field: 'lastName',
            headerName: 'Last Name',
            width: 110,
            type: 'string',
        },
        {
            field: 'email',
            headerName: 'Email',
            width: 200,
            type: 'string',
        },
        {
            field: 'phone',
            headerName: 'Phone',
            type: 'string',
            width: 120,
        },
        {
            field: 'createdAt',
            headerName: 'Created At',
            width: 100,
            type: 'string'
        },
        {
            field: 'verified',
            headerName: 'Verified',
            type: 'boolean',
            width: 80,
        },
    ];

const Users = () => {
    const [open, setOpen] = useState(false)
    console.log(open)
  return (
    <div className="users">
      <div className="info">
        <h2>Users</h2>
        <button onClick={() => setOpen(true)}>Add New User</button>
      </div>
      <DataTable slug="users" columns={columns} rows={userRows} />
      {open && <AddUser slug="user" columns={columns} setOpen={setOpen}/>}
    </div>
  )
}

export default Users
