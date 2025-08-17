import React from 'react'

export default function Contact() {
  return (
    <section className="container my-5">
      <h2 className="text-center mb-4">CONTACT SECTION</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form>
            <div className="mb-3">
              <label htmlFor="userName" className="form-label">userName</label>
              <input type="text" className="form-control" id="userName" />
            </div>
            <div className="mb-3">
              <label htmlFor="userAge" className="form-label">userAge</label>
              <input type="number" className="form-control" id="userAge" />
            </div>
            <div className="mb-3">
              <label htmlFor="userEmail" className="form-label">userEmail</label>
              <input type="email" className="form-control" id="userEmail" />
            </div>
            <div className="mb-3">
              <label htmlFor="userPassword" className="form-label">userPassword</label>
              <input type="password" className="form-control" id="userPassword" />
            </div>
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-info w-25">send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
