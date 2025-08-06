import axios from "axios";
import React, { useEffect, useState } from "react";
import Api from "./BackendRoute";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";



const Profile = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({});
    const [update, setUpdate] = useState({});
    const [showForm, setShowForm] = useState(false);
    const idd = useParams().id;
    const userData = JSON.parse(localStorage.getItem("userinfo"));
    console.log(userData, "userrrrrr");

    const findOne = async () => {
        try {
            const result = await axios.get(Api.find.url.replace(":id", idd), {
                headers: {
                    Authorization: `Bearer ${userData.body.token}`,
                },
            });
            console.log(result)
            if (result.data.status === 200) {
                setData(result.data.body);
                setUpdate(result.data.body);
                toast.success("User data fetched successfully");
            } else {
                toast.error("Failed to fetch user data");
            }
        } catch (error) {
            toast.error("Error fetching user data");
            console.log(error);
        }
    };

    useEffect(() => {
        findOne();
    }, []);

    const myfunction = () => {
        setShowForm(!showForm);
    };

    const handleChange = (e) => {
        setUpdate({ ...update, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        console.log("hello")
        try {
             console.log("hello1")
            const updateData = await axios.put(Api.updateuser.url.replace(":id", idd), update, {
                headers: {
                    Authorization: `Bearer ${userData.body.token}`,
                },
            });
             console.log("hello3")
            console.log(updateData)
            if (updateData.data.status === 200) {
                toast.success("User updated successfully");
                navigate('/alluser');
            }
        } catch (error) {
            toast.error("Error updating user");
            console.log(error);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "800px" }}>
            <h1 className="text-center mb-4" style={{ color: "#007bff" }}>User Profile</h1>

            {/* User Info Table */}
            <div className="table-responsive">
                <table className="table table-bordered table-striped" style={{ backgroundColor: "#f8f9fa" }}>
                    <thead style={{ backgroundColor: "#007bff", color: "white" }}>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{data._id}</td>
                            <td>{data.name}</td>
                            <td>{data.email}</td>
                            <td>
                                <button
                                    onClick={myfunction}
                                    className={`btn ${showForm ? "btn-danger" : "btn-info"} btn-sm`}
                                    style={{ marginRight: "10px" }}
                                >
                                    {showForm ? "Cancel Edit" : "Edit"}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Edit Form (only shown if showForm is true) */}
            {showForm && (
                <div className="card mt-4 p-4" style={{ backgroundColor: "#e9ecef" }}>
                    <h3 className="text-center mb-4" style={{ color: "#007bff" }}>Edit User Info</h3>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                id="name"
                                name="name"
                                value={update.name}
                                onChange={handleChange}
                                style={{ border: "2px solid #007bff" }}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                name="email"
                                value={update.email}
                                onChange={handleChange}
                                style={{ border: "2px solid #007bff" }}
                            />
                        </div>
                        <button
                            type="button"
                            className="btn btn-success w-100"
                            onClick={handleSubmit}
                            style={{ borderRadius: "5px" }}
                        >
                            Save Changes
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Profile;