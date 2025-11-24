import React, { useState } from "react";
import "./header.css";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const {cartItem} = useSelector((state)=>state.flower)

  return (
    <div className="header container">
      <div className="header-left">
        <h1>exclisive</h1>
        <ul>
          <li>
            <Link to="/">home</Link>
          </li>
          <li>
            <a href="">about us</a>
          </li>
          <li>
            <a href="">contact</a>
          </li>
          <li>
            <a href="">sign up</a>
          </li>
        </ul>
      </div>
      <div className="header-right">
        <div className="search">
          <input type="text" placeholder="typing..." />
          <IoIosSearch />
        </div>
        <div className="icons">
          <a href="">
            <div className="icon">
              <CiHeart />
            </div>
          </a>
          <Link to="cart">
            <div className="icon">
              <CiShoppingCart  className="icon-react"/>
              <div className="count">{cartItem.length}</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
