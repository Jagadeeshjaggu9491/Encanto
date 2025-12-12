import React from "react";

export default function OffcanvasNav({ onOpenForm }) {
  return (
    <nav className="navbar navbar-dark navbar-expand-lg bg-transparent py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-white" href="#">
          ENCANTO
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNav"
          aria-controls="offcanvasNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="offcanvas offcanvas-end text-bg-dark"
          tabIndex={-1}
          id="offcanvasNav"
          aria-labelledby="offcanvasNavLabel"
        >
          <div className="offcanvas-header">
            <h5 id="offcanvasNavLabel">Menu</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link text-white" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white" href="#amenities">
                  Amenities
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white" href="#floorplans">
                  Floorplans
                </a>
              </li>
              <li className="nav-item mt-3">
                <button
                  className="btn btn-outline-light w-100"
                  onClick={onOpenForm}
                >
                  <i className="fa fa-envelope me-2"></i>Enquire
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-none d-lg-block">
          <button className="btn btn-outline-light" onClick={onOpenForm}>
            <i className="fa fa-envelope me-2"></i>Enquire
          </button>
        </div>
      </div>
    </nav>
  );
}
