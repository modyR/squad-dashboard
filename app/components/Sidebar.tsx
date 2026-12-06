"use client";

import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div id="sidenavv" style={{ position: "relative" }}>
      {/* Sidebar */}
      <nav
        style={{
          background: "#343a40",
          color: "white",
          height: "100vh",
          position: "fixed",
          width: isOpen ? "200px" : "0",
          left: isOpen ? "0" : "-200px",
          overflow: "hidden",
          transition: "left 0.3s ease-in-out",
          padding: isOpen ? "16px" : "0",
        }}
      >
        <div>
          <h3 style={{ textAlign: "center" }}>Dashboard</h3>
          <ul style={{ padding: 0, marginTop: "20px", listStyle: "none" }}>
            {/* Squadlink Features */}
            <li style={{ marginBottom: "10px" }}>
              <span style={{ color: "#aaa", fontSize: "12px", fontWeight: "bold" }}>SQUADLINK</span>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/categories" style={{ color: "white", textDecoration: "none" }}>
                Categories
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/categories" style={{ color: "white", textDecoration: "none" }}>
                Add Category
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/colors" style={{ color: "white", textDecoration: "none" }}>
                Colors
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/colors" style={{ color: "white", textDecoration: "none" }}>
                Add Color
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/products-squadlink" style={{ color: "white", textDecoration: "none" }}>
                Products
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/products-squadlink" style={{ color: "white", textDecoration: "none" }}>
                Add Product
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/about" style={{ color: "white", textDecoration: "none" }}>
                About
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/hero" style={{ color: "white", textDecoration: "none" }}>
                Hero
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/ourclients" style={{ color: "white", textDecoration: "none" }}>
                Our Clients
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/seo" style={{ color: "white", textDecoration: "none" }}>
                SEO
              </a>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="/dashboard/featuredproducts" style={{ color: "white", textDecoration: "none" }}>
                Featured Products
              </a>
            </li>
            {/* Removed About and Carousel */}
            {/* Hidden: Add Brand */}

            <li style={{ marginTop: "20px" }}>
              <a href="/" style={{ color: "white", textDecoration: "none" }}>
                Logout
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        style={{
          position: "absolute",
          top: "20px",
          left: isOpen ? "200px" : "10px",
          background: "#000",
          color: "white",
          border: "none",
          cursor: "pointer",
          padding: "8px 12px",
          fontSize: "18px",
          transition: "left 0.3s ease-in-out",
          borderRadius: "5px",
        }}
      >
        {isOpen ? <FaArrowLeft /> : <FaArrowRight />}
      </button>

      {/* Spacer to push content */}
      <div style={{ marginLeft: isOpen ? "200px" : "0", transition: "margin-left 0.3s ease-in-out" }} />
      <style
  dangerouslySetInnerHTML={{
    __html: "\n  a {\n    color: #fff !important;\n}\n"
  }}
/>

    </div>
  );
}
