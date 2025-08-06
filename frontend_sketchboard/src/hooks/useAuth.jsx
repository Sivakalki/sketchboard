import { useState, useEffect, createContext, useContext } from "react";


export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    // const apiurl = process.env.REACT_APP_API_URL;
    const apiurl = "http://localhost:8080";


    useEffect(() => {

        console.log("calling this to fetch the token from the local storage")

        const storedAccess = localStorage.getItem("token");
        if (storedAccess) {
            setToken(storedAccess);
        }

        console.log(token, storedAccess, " is the stored token")

        setIsAuthLoading(false);
    }, []);

    const handleLogin = (access) => {
        setToken(access)
        localStorage.setItem("token", access);
    };

    const handleLogout = () => {
        setToken(null)
        console.log("calling logout")
        localStorage.removeItem("token")
    };

    return (
        <UserContext.Provider
            value={{
                apiurl,
                token,
                handleLogin,
                handleLogout,
                isAuthLoading,
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useAuth must be used within a UserProvider");
    }
    return context;
};

export default useAuth;