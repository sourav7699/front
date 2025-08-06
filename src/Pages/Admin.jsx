import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Api from "./BackendRoute";

const Admin = () => {
    const [data, setData] = useState([])
    const userData = JSON.parse(localStorage.getItem("userinfo"))
    console.log(userData)

    const res = async () => {
        try {
            const dataa = await axios.get(Api.alluserr.url, {
                headers: { Authorization: `Bearer ${userData.body.token}` },
            })
            if (dataa.data.status === 200) {
                setData(dataa.data.body.length)
                console.log(dataa)
                console.log(data)
            }

        }
        catch (error) {
            console.log(error, "error in toteluser")
        }
    }
    useEffect(() => {
        res()
    }, [])

    let navigate = useNavigate()
    const myTable = () => {
        navigate("/alluser")
    }

    const Addproduct = () => {
        navigate("/addproduct")
    }
    const allproductpage=()=>{
       navigate("/allproduct")
    }


    return (<>
        {/* <div className="container-fluid mt-1 ">
            <div className="row">
                <div className="col-12 text-center bg-primary text-white">
                    <h1>Admin</h1>
                </div>
            </div>
        </div>
        <div className="container-fluid bg-dark">
            <div className="row">
                <div className="col-3">
                    <div>
                        <button  className="btn btn-primary mt-2">Navigation</button>
                    </div>
                </div>
                <div className="col-9 text-white">
                    <div><h1>Totel user</h1><p>
                        {data}</p></div>
                </div>
            </div>
            <div className="col-3">
                <button onClick={myTable} className="btn btn-primary mt-2">Navigation</button>
            </div>
        </div> */}

        <div className="container-fluid">
            {/* Header */}
            <div className="row">
                <div className="col-12 text-center bg-primary text-white py-3 shadow">
                    <h1 className="m-0">Admin Dashboard</h1>
                </div>
            </div>

            {/* Main Layout */}
            <div className="row m-0" style={{ minHeight: "100vh" }}>
                {/* Sidebar */}
                <div className="col-md-3 bg-light p-4 border-end">
                    <h5 className="text-dark mb-4">Navigation</h5>
                    <button onClick={myTable} className="btn btn-outline-primary w-100 mb-3">
                        Show Users
                    </button>
                    <button onClick={Addproduct} className="btn btn-outline-primary w-100 mb-3">
                        AddProduct
                    </button>
                    <button onClick={allproductpage} className="btn btn-outline-primary w-100 mb-3">
                        allproduct
                    </button>
                    {/* You can add more nav buttons here */}
                </div>

                {/* Main Content */}
                <div className="col-md-9 p-4 bg-dark text-white">
                    <h2 className="mb-4">Total Users</h2>
                    <div className="bg-secondary p-3 rounded shadow-sm">
                        <p>{data}</p>
                    </div>
                </div>
            </div>
        </div>


    </>)
};

export default Admin;
