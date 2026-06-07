import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const AreaPrivada = () => {
    const { store } = useGlobalReducer();
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        if (!store.token) {
            navigate("/login");
            return;
        }
        const fetchPrivateData = async () => {
            try {
                const backendUrl = import.meta.env.VITE_BACKEND_URL;
                const resp = await fetch(`${backendUrl}/api/protected`, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${store.token}`
                    }
                });
                if (resp.ok) {
                    const data = await resp.json();
                    setUserData(data);
                } else {
                    navigate("/login");
                }
            } catch (error) {
                console.error("Error cargando ruta privada", error);
            }
        };

        fetchPrivateData();
    }, [store.token, navigate]);

    return (
        <div className="container mt-5 text-center">
            <div className="alert alert-success role=alert">
                <h1 className="display-4">🔒 Área Privada</h1>
                <p className="lead">¡Bienvenido! Solo los usuarios autenticados pueden ver esto.</p>
            </div>
        </div>
    );
};