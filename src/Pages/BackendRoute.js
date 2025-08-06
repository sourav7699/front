
const BackendUrl = process.env.REACT_APP_URL
console.log(BackendUrl, "backenurl")

const Api = {
  sign: {
    url: `${BackendUrl}/user/signup`,
    method: "post"
  },
  log: {
    url: `${BackendUrl}/user/login`,
    method: "post"
  },
  alluserr: {
    url: `${BackendUrl}/user/alldata`,
    method: "get"
  },
  find: {
    url: `${BackendUrl}/user/findone/:id`,
    method: "get"
  },
  updateuser: {
    url: `${BackendUrl}/user/update/:id`,
    method: "put"
  },

  allItem: {
    url: `${BackendUrl}/pro/all`,
    method: "get"
  },

  usercard: {
    url: `${BackendUrl}/add/addto`,
    method: "post"
  },
  //   userCardItem:{url:`${BackendUrl}/add/finds/:id`,
  //      method:"get"
  // },
  userCardItem: {
    url: `${BackendUrl}/add/find`,
    method: "get"
  },
  AddProduct: {
    url: `${BackendUrl}/pro/add`,
    method: "post"
  },
  UpdateProduct:{
    url:`${BackendUrl}/add/find/:id`,
    method:"put"
  },

     GetAdminProduct:{url:`${BackendUrl}/pro/all`,
      method:"get"
    }

}
export default Api