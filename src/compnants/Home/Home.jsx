import React from 'react'

export default function Home() {
  return (
     <section
      className="text-center text-white d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: "#1abc9c", 
        padding: "100px 0",
        flexDirection: "column"
      }}
    >
     
      <img
        src="src/assets/imgi_1_avataaars.svg"   
        alt="Profile Icon"
        className="rounded-circle mb-4"
        style={{ width: "150px", height: "150px" }}
      />

      
      <h1 className="fw-bold text-uppercase">Start Framework</h1>

      
      <div className="d-flex align-items-center justify-content-center my-3">
        <div style={{ height: "3px", width: "70px", backgroundColor: "white" }}></div>
        <div style={{ fontSize: "1.5rem", margin: "0 15px" }}>&#9733;</div>
        <div style={{ height: "3px", width: "70px", backgroundColor: "white" }}></div>
      </div>

      
      <p>Graphic Artist - Web Designer - Illustrator</p>
    </section>
  )
}
