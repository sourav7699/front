// import React, { useContext } from "react";
// import photo from "../assests/product-8.jpg.webp"
// import Api from "./BackendRoute";
// import axios from "axios";
// import { useState } from "react";
// import { useEffect } from "react";
// import { Usercontact } from "../App";
// import { Link, useNavigate } from "react-router-dom";
// const Men = () => {
//   let[addtocart,setaddtocart]=useState([])
//   const [data, setData] = useState([])
//   const userData = JSON.parse(localStorage.getItem("userinfo"))
//   const backendUrl = process.env.REACT_APP_URL
//   const { lengths } = useContext(Usercontact)
//   const navigate = useNavigate()
//   const allProduct = async () => {
//     try {
//       const result = await axios.get(Api.allItem.url)
//       console.log(result,"thisssssssssssssssssis")
//       if (result.data.status === 200) {
//         setData(result.data.body)
//       if(data && data.body && data.body.token){
// const id=result.data.body.map((e)=>(e._id))
//         setaddtocart(id)
//         lengths()
//       }
        
//       }
//       else {
//         console.log("bbbbbbbb")
//       }
//     }
//     catch (error) {
//       console.log(error, "error in fetching products")
//     }
//   }
  
//   const handleSubmit = async (proid) => {
//     try {
//       const data = await axios.post(Api.usercard.url, { ProductId: proid }, { headers: { Authorization: `Bearer ${userData.body.token}` } })
//       console.log(data)
//       console.log((Api.usercard.url, {
//         headers: {
//           Authorization: `Bearer ${userData.body.token}
//         ` }
//       }), "this req with token")
//       lengths()
       
//       if (data.data.status === 200) {
//         console.log(data, "this is userr add to cart data")
//         setaddtocart({...addtocart,[proid]:"go to card"})
//         setTimeout(() => {
         
//            navigate("/card")
//              lengths()
//         }, 1000);
       
      

//       }
//       else {
//         console.log("data nhi hai")
//       }
//     } catch (error) {
//       console.log(error, "error in addtocard")
//     }
//   }
//   useEffect(() => {
//     allProduct()
//   }, [])
//   console.log(data, "thissssssssssssssssssss")
//   const mendat = data.filter((e) => {
//     return e
//   })
  
//   return (<>


//     <div className="container">
//       <div className="row mt-5">
//         <div className=" col-12 col-sm-12 col-md-12 text-center ">
//           <h1>
//             Men
//           </h1>
//         </div>
//       </div>
//       <div className="row justify-content-center justify-content-between h-25 ">
//         {data.map((e) => (<>

//           <div className="col-12 col-sm-5 col-md-3 mt-5 justify-content-center border d-flex flex-column h-25  text-dark py-3">
//             <img src={`${backendUrl}/image/${e.image}`} alt="" className="img-fluid " style={{ height: "300px", }} />
//             <div className="row mt-2 ">
//               <div className="col-12 mt-2 d-flex justify-content-between text-center">
//                 <p>
//                   price{e.price}
//                 </p>
               
                  
//                   {userData &&
//                 userData.body &&
//                 userData.body.token &&
//                 addtocart.includes(e._id) ? (<button onClick={()=>navigate("/card")} className="btn btn-primary">go to cart</button>): (

//  <button
//     onClick={() => {
//       if (!userData) {
//         alert("Please login first.");
//         navigate("/login"); // Redirect to login
//         return;
//       }
//       handleSubmit(e._id);
//     }}
//     className="btn btn-primary"
//   >
//     Add to cart
//   </button>
//                   ) }
//               </div>
//             </div>
//           </div>

//         </>))}
//       </div>
//     </div>
//   </>)
// }


// export default Men
import React, { useContext, useEffect, useState } from "react";
import photo from "../assests/product-8.jpg.webp";
import Api from "./BackendRoute";
import axios from "axios";
import { Usercontact } from "../App";
import { useNavigate } from "react-router-dom";

const Men = () => {
  const [addtocart, setaddtocart] = useState([]);
  const [data, setData] = useState([]);
  const userData = JSON.parse(localStorage.getItem("userinfo"));
  const backendUrl = process.env.REACT_APP_URL;
  const { lengths } = useContext(Usercontact);
  const navigate = useNavigate();

  const allProduct = async () => {
    try {
      const result = await axios.get(Api.allItem.url);
      console.log(result, "Product data fetched");

      if (result.data.status === 200) {
        setData(result.data.body);
        lengths(); // optional - depends on what it does in your app
      } else {
        console.log("No product data found");
      }
    } catch (error) {
      console.log(error, "Error in fetching products");
    }
  };

  const handleSubmit = async (proid) => {
    try {
      const response = await axios.post(
        Api.usercard.url,
        { ProductId: proid },
        {
          headers: {
            Authorization: `Bearer ${userData.body.token}`,
          },
        }
      );

      if (response.data.status === 200) {
        console.log(response, "Added to cart");
        setaddtocart((prev) => [...prev, proid]);
        lengths();

        setTimeout(() => {
          navigate("/card");
        }, 1000);
      } else {
        console.log("Failed to add to cart");
      }
    } catch (error) {
      console.log(error, "Error in add to cart");
    }
  };

  useEffect(() => {
    allProduct();
  }, []);

  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-12 text-center">
          <h1>Men</h1>
        </div>
      </div>

      <div className="row justify-content-center justify-content-between h-25">
        {data.map((e) => (
          <div
            key={e._id}
            className="col-12 col-sm-5 col-md-3 mt-5 border d-flex flex-column text-dark py-3"
          >
            <img
              src={e.image ? `${backendUrl}/image/${e.image}` : photo}
              alt=""
              className="img-fluid"
              style={{ height: "300px" }}
            />
            <div className="row mt-2">
              <div className="col-12 mt-2 d-flex justify-content-between text-center">
                <p>Price: {e.price}</p>

                {userData?.body?.token && addtocart.includes(e._id) ? (
                  <button
                    onClick={() => navigate("/card")}
                    className="btn btn-primary"
                  >
                    Go to cart
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (!userData?.body?.token) {
                        alert("Please login first.");
                        navigate("/login");
                        return;
                      }
                      handleSubmit(e._id);
                    }}
                    className="btn btn-primary"
                  >
                    Add to cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Men;

