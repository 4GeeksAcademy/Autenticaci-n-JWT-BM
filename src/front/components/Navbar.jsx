import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx"; 

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();
    const token = localStorage.getItem("jwt-token") || store.token;

    const handleLogout = () => {
        localStorage.removeItem("jwt-token");
        dispatch({ type: "logout_user" });
        alert("Sesión cerrada correctamente.");
        navigate("/login");
    };

    return (
        <div className="navbar navbar-light bg-light shadow-sm">
            <div className="container">
                <Link to="/">
                    <span className="navbar-brand mb-0 h1"> Autenticación JWT </span>
                </Link>
                <div className="ml-auto">
                    {!token ? (
                        <div>
                            <Link to="/signup">
                                <button className="btn btn-primary mx-2">Registro</button>
                            </Link>
                            <Link to="/login">
                                <button className="btn btn-primary">Inicia sesión</button>
                            </Link>
                        </div>
                    ) : (
                        <div>
                            <button onClick={handleLogout} className="btn btn-danger">
                                Cerrar sesión
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};