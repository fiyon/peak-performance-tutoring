import { createContext } from "react";
import { useState } from "react";

 export const AuthContext = createContext();

function AuthContextProvider({children}) {
    const [admin, setAdmin] = useState(() => {
        const savedAdmin = localStorage.getItem("admin");
        return savedAdmin ? JSON.parse(savedAdmin) : null;
    });

    const loginAdmin = (admin) => {
        localStorage.setItem("admin", JSON.stringify(admin));
        setAdmin(admin);
    };

    const logoutAdmin = () => {
        localStorage.removeItem("admin");
        setAdmin(null);
    };  
    return (
        <AuthContext.Provider value={{admin, setAdmin, loginAdmin, logoutAdmin}}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContextProvider;
