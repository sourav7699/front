// import react, { useEffect, useState } from "react"
// import axios from "axios"
// import Api from "./BackendRoute"
// import { toast } from "react-toastify"


// const AddToCard = () => {
//     const [dataa, setDataa] = useState([])
//     const [quantity, setqunatity] = useState({})
//     const backendUrl = process.env.REACT_APP_URL






//     const tokens = JSON.parse(localStorage.getItem("userinfo"))
//     console.log(tokens)
//     const idd = tokens?.body?._id
//     console.log(idd, "this is idd")
//     const token = tokens?.body?.token
//     console.log(token)
//     const data = async () => {

//         try {


//             const data = await axios.get(Api.userCardItem.url.replace(":id", `${idd}`), { headers: { Authorization: `Bearer ${token}` } })
//             // const data = await axios.get(Api.userCardItem.url, { headers: { Authorization: `Bearer ${token}` } })
//             console.log(data)
//             // console.log(Api.userCardItem.url.replace(":id", `${idd}`))
//             if (data.data.status === 200) {
//                 const Alldata = data.data.body
//                 const userItem = Alldata.filter((e) => e.userId?._id === idd)
//                 setDataa(userItem)
//                 console.log(userItem, "this is user dataaaaaa")
//                 const quantityMap = {};
//                 userItem.forEach(item => {
//                     quantityMap[item._id] = item.quantity || 1;
//                 });
//                 setQuantities(quantityMap);
//             }

//         }
//         catch (error) {
//             console.log(error, "error in user card item")
//         }
//     }
//     useEffect(() => {
//         data();
//     }, [])





//     const additem = async (ids) => {

//         try {
//             const tokens = JSON.parse(localStorage.getItem("userinfo"))
//             console.log(tokens)
//             const idd = tokens?.body?._id
//             console.log(idd, "this is idd")
//             const token = tokens?.body?.token
//             console.log(token)
//             console.log("idsssss", ids)
//             console.log(Api.UpdateProduct.url)
//             const udpaaaa = Api.UpdateProduct.url.replace(":id", ids)
//             console.log("udpaaaa", udpaaaa)

//             const updatepro = await axios.put(Api.UpdateProduct.url.replace(":id", ids), {
//                 quantity: quantity,
//             }, { headers: { Authorization: `Bearer ${token}` } })
//             console.log(Api.UpdateProduct.url)
//             console.log(updatepro)
//             console.log("hello")
//             toast.success("Quantity updated!")
//             data()

//         } catch (error) {

//         }



//     }




//     return (<>
//         <div className="container mt-5 mb-5">
//             <div className="row justify-content-between">
//                 <div className=" col-sm-12 col-md-6">
//                     <div className="row">
//                         <div className="col-12 border d-flex  " style={{ justifyContent: "space-between" }}>
//                             <div>
//                                 <h1>
//                                     fashion(25)
//                                 </h1>
//                             </div>
//                             <div>
//                                 <h5>Grocery</h5>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="row mt-2">

//                         <div className="col-12 border d-flex justify-content-between">
//                             <div>
//                                 <h5>From saved Address</h5>
//                             </div>
//                             <div>
//                                 <button type="button" className="btn btn-primary">Enter delivery code</button>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="row border mt-2">{dataa.map((e) => (<div className="col-12 d-flex justify-content-between">
//                         <div>
//                             <img src={`${backendUrl}/image/${e.ProductId.image}`} style={{ height: "150px", width: "100px", marginTop: "20px" }} />
//                         </div>
//                         <div>
//                             <h5>{e.ProductId.brand}</h5>
//                             <h6>Rs{e.ProductId.price}</h6>
//                         </div>
//                         <div>
//                             <p>Delivery by Wed May 14 | ₹80Free</p>
//                             <button className="btn btn-primary">-</button>
//                             <button onClick={() => additem(e._id)} className="btn btn-primary" style={{ marginLeft: "5px" }}>+</button>

//                             <button className="btn btn-primary" style={{ marginLeft: "5px" }}>remove</button>
//                         </div>

//                     </div>))}




//                     </div>
//                     <div className="row mt-2">
//                         <div className="col-12 d-flex justify-content-end">
//                             <button type="button" className="btn btn-warning">Place order</button>
//                         </div>
//                     </div>
//                 </div>
//                 <div className=" col-sm-12 col-md-5 border">
//                     <div className="row"> <div>
//                         <h5 className="text-center">Price-Detail</h5>
//                     </div>
//                         <div className="row">
//                             <div className="col-12 d-flex justify-content-around">
//                                 <div className="div sm:">
//                                     <h6>price</h6>
//                                 </div>
//                                 <div className="div">
//                                     <h6>{dataa.reduce((a, b) => (
//                                         a + b.ProductId.price), 0)}</h6>
//                                 </div>
//                             </div>
//                             <div className="col-12 mt-5 d-flex justify-content-around">
//                                 <div className="div">
//                                     <h6>Total Amount</h6>
//                                 </div>
//                                 <div className="div">
//                                     <h6>{dataa.reduce((a, b) => (
//                                         a + b.ProductId.price), 0)}</h6>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </>)
// }
// export default AddToCard
import React, { useEffect, useState } from "react";
import axios from "axios";
import Api from "./BackendRoute";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddToCard = () => {
    const [dataa, setDataa] = useState([]);
    const [quantities, setQuantities] = useState({});
    const backendUrl = process.env.REACT_APP_URL;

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
                const userItems = allData.filter((e) => e.userId?._id === idd);
                setDataa(userItems);

                const qtyMap = {};
                userItems.forEach((item) => {
                    qtyMap[item._id] = item.quantity || 1;
                });
                setQuantities(qtyMap);
            }
        } catch (error) {
            console.error("Error fetching cart data", error);
        }
    };

    useEffect(() => {
        fetchCartData();
    }, []);

    const updateQuantity = async (id, newQty) => {
        try {
            await axios.put(
                Api.UpdateProduct.url.replace(":id", id),
                { quantity: newQty },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("Quantity updated!");
            fetchCartData();
        } catch (error) {
            toast.error("Failed to update quantity");
            console.error("Error updating quantity", error);
        }
    };

    const handleIncrease = (id) => {
        const newQty = (quantities[id] || 1) + 1;
        setQuantities({ ...quantities, [id]: newQty });
        updateQuantity(id, newQty);
    };

    const handleDecrease = (id) => {
        const newQty = Math.max(1, (quantities[id] || 1) - 1);
        setQuantities({ ...quantities, [id]: newQty });
        updateQuantity(id, newQty);
    };
    const navigate=useNavigate()
    const hanldeclick=(id)=>{
          navigate(`/order/${id}`)
    }

    return (
        <div className="container mt-5 mb-5">
            <div className="row justify-content-between">
                <div className="col-sm-12 col-md-6">
                    <div className="row">
                        <div className="col-12 border d-flex justify-content-between">
                            <h1>Fashion({dataa.length})</h1>
                            <h5>Grocery</h5>
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col-12 border d-flex justify-content-between">
                            <h5>From saved Address</h5>
                            <button className="btn btn-primary">Enter delivery code</button>
                        </div>
                    </div>

                    <div className="row border mt-2">
                        {dataa.map((e) => (
                            <div key={e._id} className="col-12 d-flex justify-content-between align-items-center border-bottom py-2">
                                <img
                                    src={`${backendUrl}/image/${e.ProductId.image}`}
                                    alt="Product"
                                    style={{ height: "150px", width: "100px" }}
                                />
                                <div>
                                    <h5>{e.ProductId.brand}</h5>
                                    <h6>Rs {e.ProductId.price}</h6>
                                    <p>Delivery by Wed May 14 | ₹80 Free</p>
                                    <p>Quantity: {quantities[e._id] || 1}</p>
                                    <button className="btn btn-primary" onClick={() => handleDecrease(e._id)}>-</button>
                                    <button className="btn btn-primary ms-2" onClick={() => handleIncrease(e._id)}>+</button>
                                    <button className="btn btn-danger ms-2">Remove</button>
                                    <button onClick={()=>hanldeclick(e._id)} className="btn btn-warning">Place order</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="row mt-2">
                        
                    </div>
                </div>

                <div className="col-sm-12 col-md-5 border">
                    <div className="row">
                        <h5 className="text-center">Price-Detail</h5>
                        <div className="col-12 d-flex justify-content-between px-3 mt-3">
                            <h6>Price</h6>
                            <h6>
                                ₹
                                {dataa.reduce(
                                    (sum, item) => sum + item.ProductId.price * (quantities[item._id] || 1),
                                    0
                                )}
                            </h6>
                        </div>
                        <div className="col-12 d-flex justify-content-between px-3 mt-2">
                            <h6>Total Amount</h6>
                            <h6>
                                ₹
                                {dataa.reduce(
                                    (sum, item) => sum + item.ProductId.price * (quantities[item._id] || 1),
                                    0
                                )}
                            </h6>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddToCard;
