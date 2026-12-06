import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import HomeIcon from "@mui/icons-material/Home";
import Button from "@mui/material/Button";
import auth from "../lib/auth-helper";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Badge from "@mui/material/Badge";

const isActive = (location, path) => location.pathname === path ? "#ff4081" : "#ffffff";

const isPartActive = (location, path) => {
    if (location.pathname.includes(path)) return { color: "#ff4081" };
    else return { color: "#ffffff" };
};

// const isPartActive = (location, path) => {
//     if (location.pathname.includes(path)) return { color: "#bef67a" };
//     else return { color: "#ffffff" };
// };

export default function Menu() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <AppBar position="static">
            <Toolbar sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                {/* <Link to="/">
                    <IconButton aria-label="Home" sx={{ color: isActive(location, "/") }}>
                        <HomeIcon />
                    </IconButton>
                </Link> */}

                {/* <Link to="/qualifications/all" style={{ textDecoration: "none" }}>
                    <Button sx={{ color: isActive(location, "/qualifications/") }}>
                        All Qualifications
                    </Button>
                </Link> */}

                {/* <Link to="/users">
                    <Button sx={{ color: isActive(location, "/users") }}>Users</Button>
                </Link> */}

                {!auth.isAuthenticated() && (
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
                        {(auth.isAuthenticated()?.user?.editor ||
                            auth.isAuthenticated()?.user?.admin ||
                            auth.isAuthenticated()?.user?.role === "Admin" ||
                            auth.isAuthenticated()?.user?.role === "admin") && (
                            <Link to="/editor/projects">
                                <Button style={isPartActive(location, "/editor/projects")}>
                                    My Projects
                                </Button>
                            </Link>
                        )}
                        {(auth.isAuthenticated()?.user?.editor ||
                            auth.isAuthenticated()?.user?.admin ||
                            auth.isAuthenticated()?.user?.role === "Admin" ||
                            auth.isAuthenticated()?.user?.role === "admin") && (
                            <Link to="/editor/qualifications">
                                <Button style={isPartActive(location, "/editor/qualifications")}>
                                    My Educations
                                </Button>
                            </Link>
                        )}
                        {(auth.isAuthenticated()?.user?.editor ||
                            auth.isAuthenticated()?.user?.admin ||
                            auth.isAuthenticated()?.user?.role === "Admin" ||
                            auth.isAuthenticated()?.user?.role === "admin") && (
                            <Link to="/editor/services">
                                <Button style={isPartActive(location, "/editor/services")}>
                                    My Services
                                </Button>
                            </Link>
                        )}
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
                )}
            </Toolbar>
        </AppBar>
    );
}