import React, { useState } from "react";
import "./AdminAddProduct.css"; // External CSS for styling
import axios from "axios";
import Api from "../Pages/BackendRoute";
import { toast } from "react-toastify";

const AdminAddProduct = () => {
    const [data, setData] = useState({})
    const Tokens = JSON.parse(localStorage.getItem("userinfo"))
    console.log(Tokens)
    const token = Tokens.body.token
    console.log(token)

    const handlechange = (e) => {
        console.log(e.target)
        if (e.target.name === "image") {
            setData({ ...data, [e.target.name]: e.target.files[0] })
        }
        else { setData({ ...data, [e.target.name]: e.target.value }) }

    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const formdata = new FormData()
            formdata.append("image", data.image)
            formdata.append("productname", data.productname)
            formdata.append("price", data.price)
            formdata.append("des", data.des)
            formdata.append("cat", data.category)
            const res = await axios.post(Api.AddProduct.url, formdata, { headers: { Authorization: `Bearer ${token}` } })
            if (res.data.status === 200) {
                toast.success(res.data.message)
            }
            console.log(res)
        }
        catch (error) {
            console.log(error, "error in addproduct in frontend")
        }
    }
    return (
        <div className="admin-form-container">
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Product Name</label>
                    <input onChange={handlechange}
                        name="productname"
                        value={data.productname}
                        type="text" placeholder="Enter product name" />
                </div>

                <div className="form-group">
                    <label>Price</label>
                    <input
                        onChange={handlechange}
                        name="price"
                        value={data.price}
                        type="number" placeholder="Enter price" />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea onChange={handlechange}
                        name="des"
                        value={data.des}
                        placeholder="Enter product description"></textarea>
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <input onChange={handlechange}
                        name="category"
                        value={data.category}
                        type="text" placeholder="Enter category" />
                </div>

                <div className="form-group">
                    <label>Image Upload</label>
                    <input onChange={handlechange}
                        name="image"
                        type="file" />
                </div>

                <button type="submit" className="submit-btn">Add Product</button>
            </form>
        </div>
    );
};

export default AdminAddProduct;
