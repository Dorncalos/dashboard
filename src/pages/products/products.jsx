import DataTable from "../../components/usersDataTable/usersDataTable";
import { products} from "../../data";
import AddUser from "../../modals/addUser";
import "./products.scss"
import {useState} from 'react'

 const columns = [
        { field: 'id', headerName: 'ID', width: 60 },
        { 
            field: 'image', 
            
            headerName: 'Image', 
            width: 100,
            type: 'string',
            renderCell: (params) => {
                return <img className="avatar" src={params.row.image || '/noavatar.png'} alt=""/>
                }
        },
        {
            field: 'title',
            headerName: 'Title',
            width: 250,
            type: 'string',
        },
        {
            field: 'color',
            headerName: 'Color',
            width: 100,
            type: 'string',
        },
        {
            field: 'price',
            headerName: 'Price',
            width: 120,
            type: 'string',
        },
        {
            field: 'createdAt',
            headerName: 'Created At',
            width: 100,
            type: 'string',
        },
        {
            field: 'inStock',
            headerName: 'In Stock',
            type: 'boolean',
            width: 100,
        },
    ];

const Products = () => {
    const [open, setOpen] = useState(false)
    console.log(open)
  return (
    <div className="products">
      <div className="info">
        <h2>Products</h2>
        <button onClick={() => setOpen(true)}>Add New Product</button>
      </div>
      <DataTable slug="products" columns={columns} rows={products} />
      {open && <AddUser slug="product" columns={columns} setOpen={setOpen}/>}
    </div>
  )
}

export default Products
