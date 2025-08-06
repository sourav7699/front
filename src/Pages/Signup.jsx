import react, { useState } from "react"
import Api from "./BackendRoute"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
const Signup = () => {
  const [data, Setdata] = useState({})
  const navigate = useNavigate()

  const handleChange = async (e) => {
    try {
      if(e.target.name==="image"){
  Setdata({ ...data, [e.target.name]:e.target.files[0] })
      }
      else{
         Setdata({ ...data, [e.target.name]: e.target.value })
      }
    }
    catch (error) {
      console.log(error, "errorr")
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formdata=new FormData()
      formdata.append("image",data.image)
       formdata.append("name",data.name)
        formdata.append("email",data.email)
         formdata.append("password",data.password)
      const res = await axios.post(Api.sign.url, formdata)
      console.log(res, "ressssss")
      if (res.data.status === 200) {
        toast.success("signup sucessfuly")
        navigate("/login")
      }
    }
    catch (error) {
      console.log(error, "errorr")
    }
  }
  return (<>
    <div className="container mt-5 p-4" style={{
      maxWidth: "500px", border: "0.1px solid #000", borderRadius: "10px",
      boxShadow: '1px 1px 10px black'
    }}>
      <h2 className="text-center mb-4">Signup</h2>
      <form onSubmit={handleSubmit}>
       <div className="mb-3">
          <input onChange={handleChange}
            type="file"
            name="image"
            className="form-control"
            
           
          />
        </div>
        <div className="mb-3">
          <input onChange={handleChange}
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter your email"
            value={data.email}
          />
        </div>
        <div className="mb-3">
          <input onChange={handleChange}
            name="password"
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={data.password}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Signup
        </button>
      </form>
    </div>

  </>)
}
export default Signup