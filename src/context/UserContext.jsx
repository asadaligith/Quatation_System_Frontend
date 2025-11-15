import { createContext, useEffect, useState } from "react";

export const userContext = createContext();

const  UserProvider = ({children})=>{

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    // Load data from localStorage
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        const savedToken = localStorage.getItem("token");

        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
            setToken(savedToken);
        }
    }, []);

    const updateUser = (userData, jwtToken) => {
        setUser(userData);
        setToken(jwtToken);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", jwtToken);
    };


    const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    };
    
return(
    <userContext.Provider value={{user, token , updateUser, logout}}>
        {children}
    </userContext.Provider>
)

};
export default UserProvider