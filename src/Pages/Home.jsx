import react from "react"
import "./Home.css"
import photo from "../assests/product-8.jpg.webp"
import photo1 from "../assests/product-7.jpg.webp"
import photo2 from "../assests/product-6.jpg.webp"
import photo3 from "../assests/product-5.jpg.webp"
import photo4 from "../assests/product-4.jpg.webp"
import photo5 from "../assests/product-3.jpg.webp"
import photo6 from "../assests/product-2.jpg.webp"
import photo7 from "../assests/product-1.jpg.webp"
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom"


const Home = () => {
  const navigate=useNavigate()
  const navi=()=>{
navigate("/men")
  }
  return (<>

   
    <section className="cards mt-5 ">
      <div className="container-fluid mb-5 ">
        <div className="row" style={{ justifyContent: "space-evenly" }}>
          <div className="col-12 col-sm-5 col-md-3 col-l-3 card1 mt-3">
            <h5>
              Men's fasioin
            </h5>
            <p>352 items</p>
            <div className="row ">
              <div className="col-6">
                <button onClick={navi} className="bts">shop now</button>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-5 col-md-4  card2 mt-3">
            <h5>
              WomenMen's fasioin
            </h5>
            <p>352 items</p>
            <div className="row ">
              <div className="col-6">
                <button className="bts">shop now</button>
              </div>
            </div>
          </div>
          <div className=" col-12 col-sm-5 col-md-4  card3 mt-3">
            <h5>
              Men's fasioin
            </h5>
            <p>352 items</p>
            <div className="row ">
              <div className="col-6">
                <button className="bts">shop now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* section for new product */}

    <div className="container-fluid mt-5 mb-5">
      <div className="row">

        <div className="col-6">
          <h1 className="h1style">
            New product
          </h1>
        </div>
        <div className="col-12 col-sm-6 mb-5">
          <ul className="d-flex" style={{ justifyContent: "space-around", alignItems: "center" }}>
            <li><a href="" className="atag">All</a></li>
            <li><a href="">Men's</a></li>
            <li><a href="">Women's</a></li>
            <li><a href="">Shoes's</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12 col-sm-4 col-md-3 d-flex justify-content-center text-center ">
          <div className="row">
            <div className="col-12 f-flex justify-content-evevnly">
              <img src={photo} alt="" className="img-fluid pl-5" />
              <div className="row">
                <div className="col-12 " style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$60</p>

                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-4 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12">
              <img src={photo1} alt="" className="img-fluid pl-5" />
              <div className="row">
                <div className="col-12" style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$80</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-4 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12 ">
              <img src={photo3} alt="" className="img-fluid pl-5" />
              <div className="row">
                <div className="col-12 ">
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$100</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-4 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12">
              <img src={photo4} alt="" className="img-fluid" />
              <div className="row">
                <div className="col-12 " style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$50</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12 col-sm-5 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12">
              <img src={photo} alt="" className="img-fluid" />
              <div className="row">
                <div className="col-12 " style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$60</p>

                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-5 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12">
              <img src={photo1} alt="" className="img-fluid" />
              <div className="row">
                <div className="col-12" style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$80</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-5 col-md-3 d-flex justify-content-center text-center">
          <div className="row">
            <div className="col-12">
              <img src={photo3} alt="" className="img-fluid" />
              <div className="row">
                <div className="col-12 " style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$100</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-5 col-md-3 d-flex justify-content-center text-center ">
          <div className="row">
            <div className="col-12">
              <img src={photo4} alt="" className="img-fluid" />
              <div className="row">
                <div className="col-12 " style={{ textAlign: "center" }}>
                  <p>Water resistant backpack
                  </p>
                  <span><FaStar style={{ color: "yellow" }} /><FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} />
                    <FaStar style={{ color: "yellow" }} /></span>
                  <br />
                  <p>$50</p>

                </div>
              </div>
            </div>
            <div className="col-12">
            </div>
          </div>
        </div>
      </div>
    </div>



  </>)
}
export default Home