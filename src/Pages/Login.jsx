import react, { useState } from "react"
import Api from "./BackendRoute"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Login = () => {
  const [data, setData] = useState({})
  const navigate = useNavigate()
  const handleChange = async (e) => {
    try {
      console.log(e.target)
      setData({ ...data, [e.target.name]: e.target.value })
    }
    catch (error) {
      console.log(error, "errorr")
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(Api.log.url, data)
      console.log(res, "ressssss")
      if (res.data.status === 200) {
        localStorage.setItem("userinfo", JSON.stringify(res.data))
        toast.success("login sucessfuly")
        navigate("/")
      }
    }
    catch (error) {
      console.log(error, "errorr")
    }
  }
  return (<>
    <div className="container mt-5" style={{
      maxWidth: "500px", borderRadius: "10px",
      boxShadow: "1px 1px 5px black"
    }}>
      <h2 className="text-center">
        Login
      </h2>
      <form onSubmit={handleSubmit} >
        <div className="mb-3">
          <input onChange={handleChange}
            type="email"
            placeholder="enter your email"
            className="form-control"
            name="email"
            value={data.value}


          />
        </div>
        <div className="mb-3">
          <input onChange={handleChange}
            type="password"
            className="form-control"
            placeholder="enter your password"
            name="password"
            value={data.value}
          />
        </div>
        <button className="btn btn-primary form-control w-50" type="sumit">login</button>

      </form>
    </div>


  </>)
}
export default Login