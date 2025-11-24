"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "../../assets/images/logo.svg";
import UserIcon from "../../assets/images/user-icon-tp.svg";
import BootstrapClient from "./BootstrapClient";
import { usePathname } from "next/navigation";

const HeaderPage = () => {
  const pathname = usePathname();
  return (
    <>
      <BootstrapClient />
      <header className="header homepage-header brd-btm sticky">
        <div className="container">
          {pathname === "/sign-in" ? (
            <div className="d-flex align-items-center justify-content-justify w-100">
              <div className="logo">
                <Link href="/">
                  <Image
                    src={Logo}
                    width={250}
                    height={35}
                    alt="logo"
                    loading="eager"
                  />
                </Link>
              </div>
              <div className="deviceMenuClick"></div>
              <nav className="topmenu ms-auto me-0 ">
                <div className="deviceMenuClose"></div>
                <ul style={{ display: "contents" }}>
                  <li>
                    <Link
                      href={"#"}
                      className="nav-button"
                      style={{ textDecoration: "none" }}
                    >
                      How it works
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/productdetail"
                      style={{ textDecoration: "none" }}
                    >
                      Books &amp; Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"#"}
                      className="nav-button"
                      style={{ textDecoration: "none" }}
                    >
                      Gifting
                    </Link>
                  </li>
                  <li>
                    <Link href="/cms/1" style={{ textDecoration: "none" }}>
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/blogs" style={{ textDecoration: "none" }}>
                      Blog
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="headerRight">
                <div className="userheadersection dropdown">
                  <button
                    className="userlink dropdown-toggle"
                    data-bs-toggle="dropdown"
                    type="button"
                    id="dropdownMenuButton"
                    aria-expanded="false"
                  >
                    <Image
                      src={UserIcon}
                      width={25}
                      height={25}
                      alt="user-icon"
                      loading="eager"
                    />
                  </button>

                  <ul
                    className="dropdown-menu"
                    aria-labelledby="dropdownMenuButton"
                  >
                    <li>
                      <Link className="dropdown-item" href="/sign-in">
                        LOG IN
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" href="/signup">
                        CREATE A NEW ACCOUNT
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="d-flex align-items-center justify-content-justify w-100">
              <div className="logo">
                <Link href="/">
                  <Image
                    src={Logo}
                    width={250}
                    height={35}
                    alt="logo"
                    loading="eager"
                  />
                </Link>
              </div>
              <div className="deviceMenuClick"></div>
              <nav className="topmenu ms-auto me-0 ">
                <div className="deviceMenuClose"></div>
                <ul style={{ display: "contents" }}>
                  <li>
                    <Link
                      href={"/dashboard"}
                      className="nav-button"
                      style={{ textDecoration: "none" }}
                    >
                      My Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/productdetail"
                      style={{ textDecoration: "none" }}
                    >
                      Start New Book
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="headerRight">
                <div className="userheadersection dropdown">
                  <button
                    className="userlink dropdown-toggle"
                    data-bs-toggle="dropdown"
                    type="button"
                    id="dropdownMenuButton"
                    aria-expanded="false"
                  >
                    <Image
                      src={UserIcon}
                      width={25}
                      height={25}
                      alt="user-icon"
                      loading="eager"
                    />
                    <span>Siddharth</span>
                  </button>

                  <ul
                    className="dropdown-menu"
                    aria-labelledby="dropdownMenuButton"
                  >
                    <li>
                      <Link className="dropdown-item" href="/sign-in">
                        LOG IN
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" href="/signup">
                        CREATE A NEW ACCOUNT
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="cartheadersection ms-4">
                  <Link className="headeractions cartLink" href="/cart"></Link>
                  <div className="card-item-cnt">1</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default HeaderPage;
