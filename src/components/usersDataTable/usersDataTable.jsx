import "./usersDataTable.scss"
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import { MdDeleteOutline } from "react-icons/md";
import { PiNotePencil } from "react-icons/pi";
import {Link} from 'react-router-dom'


const DataTable = (props) => {

const handleDelete = (id) => {
  console.log(id + "has been deleted")
}

  const actionColumn = {
  field: "action", headerName: "Action", 
  renderCell:(params) => {
    return(
      <div className="action">
        <Link to={`/${props.slug}/${params.row.id}`} className="user">
          <PiNotePencil/>
        </Link>
        <div className="delete" onClick={()=>handleDelete(params.row.id)}>
          <MdDeleteOutline/>
        </div>
      </div>
    )
  }
}

  return (
    <div className="usersDataTable">
      <Box sx={{ height: 400, width: '100%' }}>
        <DataGrid
            className="dataGrid"
            rows={props.rows}
            columns={[...props.columns, actionColumn]}
            initialState={{
            pagination: {
                paginationModel: {
                pageSize: 10,
                },
            },
            }}
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick  
            disableColumnFilter   
            disableDensitySelector 
            disableColumnSelector
            autoHeight
        />
      </Box>
    </div>
  )
}

export default DataTable
