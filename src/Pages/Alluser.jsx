import React, { useEffect, useState } from "react";
import axios from "axios"
import Api from "./BackendRoute";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Link } from 'react-router-dom'


const Alluser = () => {
    const idd = useParams().id;
    const [data, setData] = useState([]);
    const navigate = useNavigate();
    const userData = JSON.parse(localStorage.getItem("userinfo"));
    console.log(userData, "this is user dataaaaaaaa");

    const allUser = async () => {
        try {
            const res = await axios.get(Api.alluserr.url, {
                headers: {
                    Authorization: `Bearer ${userData.body.token}`,
                },
            });
            console.log(res, "this is all user data");
            if (res.data.status === 200) {
                setData(res.data.body);
                toast.success(res.data.message);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error, "error in All userdata ");
        }
    };

    useEffect(() => {
        allUser();
    }, []);

    const click = (id) => {
        navigate(`/profile/${id}`);
    };

    const deleteData = async (idd) => {
        try {
            const deleteuser = await axios.delete(Api.delete.url.replace(":id", idd), {
                headers: {
                    Authorization: `Bearer ${userData.body.token}`,
                },
            });
            allUser();
        } catch (error) {
            console.log(error, "error in delete");
        }
    };

    return (
        <>

            <div className="container" style={{ marginTop: "100px", paddingBottom: "50px" }}>
                <h1 className="text-center mb-4" style={{ color: "#007bff" }}>All User Data</h1>

                <div className="table-responsive">
                    <table className="table table-striped table-bordered" style={{ backgroundColor: "#f8f9fa" }}>
                        <thead style={{ backgroundColor: "#007bff", color: "white" }}>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((e, i) => (
                                <tr key={i}>
                                    <td>{e._id}</td>
                                    <td>{e.name}</td>
                                    <td>{e.email}</td>
                                    <td>
                                        <button
                                            onClick={() => click(e._id)}
                                            className="btn btn-info btn-sm"
                                            style={{ marginRight: "10px" }}
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => deleteData(e._id)}
                                            className="btn btn-danger btn-sm"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default Alluser;