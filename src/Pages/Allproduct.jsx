import React, { useEffect, useState } from 'react';
import './AdminProducts.css';
import axios from 'axios';
import Api from './BackendRoute';
import InputForm from '../Components/inputForm';

const AdminProducts = () => {
    const [data, setData] = useState([])
    const [showForm, SetForm] = useState(false)

    const my = () => {
        SetForm(!showForm)
    }
    const Tokens = JSON.parse(localStorage.getItem("userinfo"))
    const token = Tokens.body.token

    const Allproductss = async () => {
        try {
            const dataa = await axios.get(Api.GetAdminProduct.url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }

            })
            console.log(dataa)
            if (dataa.data.status === 200) {
                setData(dataa.data.body)
            }
        } catch (error) {

        }
    }
    useEffect(() => {
        Allproductss()
    },[])

    return (<>

        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <h1>Product Dashboard</h1>
                </div>
                <div className="col-sm-12 col-md-12 border">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Productname</th>
                                <th> Price</th>
                                <th>Catogory</th>
                                <th>
                                    <h5>Action</h5>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((e) => (<tr> <td>{e._id}</td>
                                <td>{e.brand}</td>
                                <td>{e.price}</td>
                                <td>{e.cat}</td>
                                <td><button onClick={my} type="button" className="btn btn-success">edit
                                </button>
                                    {showForm?



                                     <InputForm/>




                                        : ""}
                                    <button type="button" class="btn btn-danger">Delete</button></td></tr>))}


                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </>)

};

export default AdminProducts;
