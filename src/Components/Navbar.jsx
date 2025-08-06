import react, { useContext, useEffect } from 'react'
import { FaCartPlus } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css"
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react';
import Api from '../Pages/BackendRoute';
import axios from 'axios';
import { Usercontact } from '../App';


const Navvbar = () => {

  const [cartLength, setCartLength] = useState(0)
  const { lentgth } = useContext(Usercontact)

  useEffect(() => {
    setCartLength(8)
  }, [lentgth])
  console.log(lentgth, "this is userrrrr length ")
  const navigate = useNavigate()
  const token = JSON.parse(localStorage.getItem("userinfo"))
  console.log(token)
  const userToken = token?.body?.token
  console.log(userToken)
  const idd = token?.body?._id
  console.log(idd, "this is iddddddddddddddddddddddddddddd")



  const LogOutHandler = () => {
    try {
      localStorage.clear("userinfo")
      navigate("/login")
    }
    catch (error) {
      console.log(error, "logout")
    }

  }

  return (<>

    <nav style={{ display: "flex", justifyContent: "space-between", width: "100%", backgroundColor: "navy", padding: "10px 20px" }}>
      <h1 style={{ color: "yellow" }}>fashion</h1>
      <div className="divs" style={{ display: "none" }}>
        <GiHamburgerMenu style={{ fontSize: "40px", color: "white" }} />
      </div>
      <ul className="navchild" style={{ display: "flex", justifyContent: "space-evenly", alignItems: "center", color: "white", width: "40%" }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/men">Men</Link></li>
        {!token?.body?.token ?
          <>
            <li><Link to="/signup">Signup</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
          :
          <li><Link onClick={LogOutHandler}>Logout</Link></li>
        }

        {token?.body?.admin === "1" ? <li><Link to="/admin">Admin</Link></li>
          : ""}

      </ul>
      <ul className="navchild" style={{ width: "10%", display: "flex", justifyContent: "space-evenly", alignItems: "center" }}>
        <li><a href=""><FaUserCircle style={{ fontSize: "22px", color: "yellow" }} /></a></li>
        <li className='carditmsscount'><Link to="/card"><FaCartPlus style={{ fontSize: "22px", color: "yellow" }} /></Link><div className='cardcount'>
          <p>{lentgth} </p>

        </div></li>  <Link to ="/viewOrder"><li><FaClipboardList style={{ fontSize: "22px", color: "yellow" }} /></li></Link>
        
      </ul>
    </nav>




  </>);
}
export default Navvbar
