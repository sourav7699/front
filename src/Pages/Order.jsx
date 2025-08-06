import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useParams } from "react-router-dom";
import  { useEffect, useState } from "react";
import axios from "axios";
import Api from "./BackendRoute";



const OrderReview = () => { 
    const {id}=useParams()
     const [dataa, setDataa] = useState([]);
      const[quanity,setQuantiy]= useState({});
     const tokens = JSON.parse(localStorage.getItem("userinfo"));
    const idd = tokens?.body?._id;
    const token = tokens?.body?.token;
    const fetchCartData = async () => {
        try {
            const res = await axios.get(
                Api.userCardItem.url.replace(":id", `${idd}`),
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.status === 200) {
                const allData = res.data.body;
               
                const userItems = allData.filter((e) => e.userId?._id === idd && e._id===id);
               console.log("hellooooooooooooooo")
                setDataa(userItems);
                
 const qunMapp={}
            userItems.forEach(Items => {
                qunMapp[Items._id]=Items.quantity||1
            });
            setQuantiy(qunMapp)
            }
           
        } catch (error) {
            console.error("Error fetching cart data", error);
        }
    };

    useEffect(() => {
        fetchCartData();
    }, []);

    const navigate =useNavigate()
    const handleclick=()=>{
        navigate("/orderconf")
    }
    console.log("dataaaaaaaaaaaa",dataa)
  return (
    <div className="container my-5" style={{ maxWidth: "720px" }}>
      <div className="border p-4 shadow-sm rounded">
        <h2 className="mb-4 text-center text-primary">🧾 Order Summary</h2>

        {/* Items List */}
        <div className="mb-4">
          <h5 className="border-bottom pb-2 mb-3">🛒 Items</h5>

          {dataa.map((e)=>(<>
             <div className="d-flex justify-content-between mb-2">
            <div>
              <strong>{e.ProductId.brand}</strong> <small className="text-muted"><h6>{e.quantity}</h6></small>
            </div>
            <div>${e.ProductId.price}</div>
          </div>
         
          <hr /></>
          ))}
         
          <div className="d-flex justify-content-between fw-bold fs-5">
            <span>Total:</span>
            
            <span>${dataa.reduce(
                                    (sum, item) => sum + item.ProductId.price*(quanity[item._id] || 1) ,
                                    0
                                )}</span>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="mb-4">
          <h5 className="border-bottom pb-2 mb-2">🚚 Shipping Address</h5>
          <p className="mb-0">Rahul Sharma</p>
          <p className="mb-0">456 MG Road</p>
          <p className="mb-0">Bengaluru, Karnataka - 560001</p>
          <p>India</p>
        </div>

        {/* Payment Method */}
        <div className="mb-4">
          <h5 className="border-bottom pb-2 mb-2">💳 Payment Method</h5>
          <p>UPI (PhonePe)</p>
        </div>

        {/* Place Order Button */}
        <button  onClick={()=>handleclick()} className="btn btn-success w-100 fw-bold">
          ✅ Place Order
        </button>
      </div>
    </div>
  );
};

export default OrderReview;
