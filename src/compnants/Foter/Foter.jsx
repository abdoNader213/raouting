import React from 'react'

export default function Foter() {
  return (
     <footer>
     
      <div
        style={{ backgroundColor: "#2C3E50", color: "white", padding: "50px 0" }}
      >
        <div className="container">
          <div className="row text-center">
           
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold text-uppercase">Location</h4>
              <p className="mb-0">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

          
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold text-uppercase">Around the Web</h4>
              <div className="d-flex justify-content-center gap-3 mt-3">
                <a href="#" className="btn btn-outline-light btn-social rounded-circle">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="btn btn-outline-light btn-social rounded-circle">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="btn btn-outline-light btn-social rounded-circle">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="btn btn-outline-light btn-social rounded-circle">
                  <i className="fas fa-globe"></i>
                </a>
              </div>
            </div>

         
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold text-uppercase">About Freelancer</h4>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by Route
              </p>
            </div>
          </div>
        </div>
      </div>


      <div
        style={{
          backgroundColor: "#1A252F",
          color: "white",
          padding: "15px 0",
          textAlign: "center",
        }}
      >
        <small>Copyright © Your Website 2021</small>
      </div>
    </footer>
  )
}
