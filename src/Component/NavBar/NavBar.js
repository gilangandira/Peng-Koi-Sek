import React from "react";
import { NavBarData } from "./NavBar-Data";

function NavBar() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <div className="logo1">Peng Koi Sek</div>
          <div className="logo2">Original</div>
        </div>

        <ul className="navbar-list">
          {NavBarData.map((val, key) => {
            return (
              <li
                key={key}
                className="row"
                id={window.location.pathname === val.link ? "active" : ""}
                onClick={() => {
                  window.location.pathname = val.link;
                }}
              >
                <div className="title">{val.title}</div>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
