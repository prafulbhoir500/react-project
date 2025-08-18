import { createContext, useContext, useEffect, useState } from "react";
import { getAuthStatus } from "../services/authApi";

const SessionContext = createContext();

export const useSession = () => useContext(SessionContext);

export const SessionProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            debugger;
            try {
                const data = await getAuthStatus();
                setUser(data.user); // assuming your /auth/status returns { user: {...} }
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
        // const storeUser = JSON.parse(sessionStorage.getItem("user"));
        // if (storeUser) {
        //     setUser(storeUser);
        //     setIsLoggedIn(true);
        // }
        //setLoading(false);
    }, []);

    const login = (userData) => {
        setIsLoggedIn(true);
        setUser(userData);
        //sessionStorage.setItem("user", JSON.stringify(userData));
    };

    const logout = (data) => {
        if (data) {
            setIsLoggedIn(false);
            setUser(null);
            //sessionStorage.removeItem("user");
        }
    };

    return (
        <SessionContext.Provider value={{ isLoggedIn, loading, user, login, logout }}>
            {children}
        </SessionContext.Provider>
    )
};