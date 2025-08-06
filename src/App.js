import { useEffect } from 'react';
import './App.css';
import Api from './Pages/BackendRoute';
import axios from 'axios';

import Home from './Pages/Home';
import "bootstrap/dist/css/bootstrap.min.css"
import Footer from './Components/Footer';
import Men from './Pages/Men';
import Signup from './Pages/Signup';
import Login from './Pages/Login';
import AddToCard from './Pages/Addtocard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Admin from './Pages/Admin';
import Alluser from './Pages/Alluser';
import Profile from './Pages/Profile';
import AdminAddProduct from './Components/adminAddProduct';
import Navvbar from './Components/Navbar';
import Allproduct from './Pages/Allproduct';
import { createContext, useState } from 'react';
import OrderReview from './Pages/Order';
import OrderConfirmation from './Pages/OrderConform';
import MyOrders from './Pages/ViewOrder';
//step 1 create contaxt
export const Usercontact = createContext()
// step 2 wrap thi child inside contaxt provider
function App() {
  const [lentgth, SetLength] = useState(0)
  const token = JSON.parse(localStorage.getItem("userinfo"))
  console.log(token, "uer")
  const userToken = token?.body?.token
  console.log(userToken)
  const idd = token?.body?._id

  const cartLength = async () => {
    console.log("chla");

    try {
      const data = await axios.get(Api.userCardItem.url.replace(":id", `${idd}`), { headers: { Authorization: `Bearer ${userToken}` } })
      console.log(data, "this is card lemnnnnnnnnnn")
      if (data.data.status === 200) {
        const userr = data.data.body
        const user = userr.filter((e) => e.userId?._id === idd)
        SetLength(user.length)
        console.log(lentgth, "length");

      }
    } catch (error) {

    }
  }

  useEffect(() => {

    if (userToken && idd) {
      cartLength()
    }

  }, [])

  return (<>
    <Usercontact.Provider value={{ lentgth, SetLength, lengths: cartLength }}>
      {console.log("Context Value:", lentgth)}
      <Navvbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path='/card' element={<AddToCard />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/alluser' element={<Alluser />} />
        <Route path='/allproduct' element={<Allproduct />} />
        <Route path='/viewOrder' element={<MyOrders/>} />
        <Route path='/order/:id' element={<OrderReview />} />
         <Route path='/orderconf' element={<OrderConfirmation />} />
        <Route path='/addproduct' element={<AdminAddProduct />} />
        <Route path="/profile/:id" element={<Profile />}></Route>
      </Routes>
      <Footer />
    </Usercontact.Provider>
  </>

  );
}

export default App;
