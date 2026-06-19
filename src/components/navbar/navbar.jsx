import "./navbar.scss"
import { IoSearchOutline, IoNotificationsOutline } from "react-icons/io5";
import { AiOutlineAppstore } from "react-icons/ai";
import { IoMdExpand } from "react-icons/io";
import { LuUser } from "react-icons/lu";
import { MdOutlineSettings } from "react-icons/md";


const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="logo.png" alt="" />
        <span>AlamaAdmin</span>
      </div>
      <div className="icons">
        <div className="icon"><IoSearchOutline/></div>
        <div className="icon"><AiOutlineAppstore/></div>
        <div className="icon"><IoMdExpand/></div>
        <div className="notification">
          <div className="not-icon"><IoNotificationsOutline/></div>
          <span className="count">7</span>
        </div>
        <div className="user">
          <div className="user-icon"><LuUser/></div>
        </div>
        <div className="settings">
          <div className="icon"><MdOutlineSettings/></div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
