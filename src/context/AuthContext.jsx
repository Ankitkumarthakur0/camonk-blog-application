import { createContext, useContext, useState } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = async (email, _password) => {
        try {
            const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
            const response = await fetch(`${baseUrl}/users`);
            const users = await response.json();

            const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (foundUser) {
                setUser(foundUser);
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login Error", error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
    };

    const register = async (name, email, password) => {
        try {
            const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
            const checkRes = await fetch(`${baseUrl}/users`);
            const users = await checkRes.json();
            if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
                return false; 
            }

            const newUser = {
                id: crypto.randomUUID(),
                name,
                email,
                password,
                role: "Creator",
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
                bio: "New Creator",
                stats: {
                    totalViews: 0,
                    subscribers: 0,
                    avgReadTime: 0,
                    earnings: 0
                }
            };

            await fetch(`${baseUrl}/users`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser)
            });

            setUser(newUser);
            return true;
        } catch (error) {
            console.error("Registration Error", error);
            return false;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
