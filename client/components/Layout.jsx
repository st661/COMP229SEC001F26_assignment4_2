import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Layout.css'
import Button from "@mui/material/Button";
import auth from "../lib/auth-helper";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import HomeIcon from "@mui/icons-material/Home";
import Badge from "@mui/material/Badge";

const isActive = (location, path) => location.pathname === path ? "#ff4081" : "#ffffff";

const isActiveHome = (location, path) => location.pathname === path ? "#ff4081" : "#000000";

const isPartActive = (location, path) =>
    location.pathname.startsWith(path)
        ? { color: "#bef67a" }
        : { color: "#ffffff" };

export default function Layout() {
    const location = useLocation();

    return (
        <div>
            <div className="topcolor">
                <h1>Portfolio</h1>
                {/* {!auth.isAuthenticated() && (
                    <>
                        <Link to="/signup">
                            <Button sx={{ color: isActive(location, "/signup") }}>
                                Sign up
                            </Button>
                        </Link>
                        <Link to="/signin">
                            <Button sx={{ color: isActive(location, "/signin") }}>
                                Sign In
                            </Button>
                        </Link>
                    </>
                )}
                {auth.isAuthenticated() && (
                    <>
                        <Link to={`/user/${auth.isAuthenticated().user._id}`}>
                            <Button sx={{ 
                                color: isActive(
                                    location,
                                    `/user/${auth.isAuthenticated().user._id}`
                                ),
                             }}
                            >
                                My Profile
                            </Button>
                        </Link>
                        <Button
                            sx={{ color: "#ffffff" }}
                            onClick={() => {
                                auth.clearJWT(() => navigate("/"));
                            }}
                        >
                            Sign out
                        </Button>
                    </>
                )} */}
            </div>
            <nav className="navbar">
                <ul>
                    {/* <li><Link to="/"><p><img src="./dist/images/WolfLogo.png" />Home</p></Link></li><div className="bar" /> */}
                    <Link to="/">
                        <IconButton aria-label="Home" sx={{ color: isActiveHome(location, "/")}}>
                            <HomeIcon />
                        </IconButton>
                    </Link><div className="bar" />
                    <li><Link to="/users">
                        <Button sx={{ color: isActive(location, "/users") }}>
                            <img src="/images/WolfLogo.png" />Users
                        </Button>
                    </Link></li><div className="bar" />
                    <li>
                        <Link to="/about">
                            <Button sx={{ color: isActive(location, "/about") }}>
                                <img src="/images/WolfLogo.png" />About Me
                            </Button>
                        </Link>
                    </li><div className="bar" />
                    <li>
                        <Link to="/projects/all">
                            <Button sx={{ color: isActive(location, "/project") }}>
                                <img src="/images/WolfLogo.png" />Projects
                            </Button>
                        </Link>
                    </li><div className="bar" />
                    <li>
                         {/* style={{ textDecoration: "none" }} */}
                        <Link to="/qualifications/all">
                            <Button sx={{ color: isActive(location, "/qualifications/all") }}>
                                <img src="/images/WolfLogo.png" />Education
                            </Button>
                        </Link>
                    </li><div className="bar" />
                    <li>
                        <Link to="/services/all">
                            <Button sx={{ color: isActive(location, "/service") }}>
                                <img src="/images/WolfLogo.png" />Services
                            </Button>
                        </Link>
                    </li><div className="bar" />
                    <li>
                        <Link to="/contact">
                            <Button sx={{ color: isActive(location, "/contact") }}>
                                <img src="/images/WolfLogo.png" />Contact Me
                            </Button>
                        </Link></li>
                </ul>
            </nav>
            <hr />
        </div>
    )
}