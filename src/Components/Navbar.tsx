
import './layout.css'
import React, {useState, useEffect} from "react";
import {data, Link} from "react-router-dom";

interface User {
    username: string;
}


function Navbar(){
    const[dropdownOpen, setDropdownOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const isLoggedIn = !!user;

    useEffect(() => {
        fetch("http://localhost:5000/api/auth/protegido", {
            method: "GET",
            credentials: "include",
        }).then(res =>res.json())
        .then(data => {
            if(data.success) setUser(data.user);
        });
    }, []);

    const handleLogout = async () => {
    try{
        await fetch("http://localhost:5000/api/auth/logout", {
            method: "POST",
            credentials: "include",
        });
        setUser(null);            //limpia el user de sesion
        setDropdownOpen(false);   //cierra el dropdown
        
    }catch(err){
        console.error("Error cerrando sesion: ", err);
    }
}

    return(
        <nav className="navbar">
            <h2>InsightDock</h2>

            <div className="navbar-right">
                {user && <span className="user-welcome">Bienvenido, {user.username}!</span>}

                <div className="user-menu">
                    <div className="user-icon" onClick={toggleDropdown}>👤</div>

                    {dropdownOpen && (
                        <div className="dropdown">
                            {!isLoggedIn ? (
                                <Link to="/login" className="dropdown-item">Iniciar Sesión</Link>
                            ) : (
                                <>
                                    <button className="dropdown-item">Perfil</button>
                                    <button className="dropdown-item" onClick={handleLogout}>Cerrar Sesión</button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

//  style={{ backgroundColor: "#1e293b", padding: "1rem", color: "white" }}