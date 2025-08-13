import React from "react";
import { NavLink } from "react-router-dom";

function Navigation() {
  return (
    <div>
      <div className="d-flex align-items-center justify-content-between gap-5 ">
        <div>
          <ul className="d-flex gap-5 align-items-center ">
            <li>
              <NavLink className="text-decoration-none" to="/home">
                Home
              </NavLink>
            </li>

            <li>
              <NavLink className="text-decoration-none" to="/products">
                Products
              </NavLink>
            </li>
            <li>
              <NavLink className="text-decoration-none" to="/about">
                About
              </NavLink>
            </li>
            <li>
              <NavLink className="text-decoration-none" to="/contact">
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink className="text-decoration-none" to="/cart">
                Cart
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navigation;
