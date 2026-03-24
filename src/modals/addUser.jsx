import"./addUser.scss"

const AddUser = (props) => {
  const handleSubmit = (e) => (
    e.preventDefault()

    // add product
  )
  return (
    <div className="addUser">
      <div className="userModal">
        <span className="close" onClick={()=> props.setOpen(false)}>X</span>
        <h2>{props.slug}</h2>
        <form action="" onSubmit={handleSubmit}>
          {props.columns
          .filter((item)=> item.field !== "id" && item.field !== "avatar")
          .map(item => (
            <div className="item" key={item.slug}>
              <label>{item.headerName}</label>
              <input type={item.type} placeholder={item.field}/>
            </div>
          ))}
          <button>Send</button>
        </form>

      </div>
      

    </div>
  )
}

export default AddUser
