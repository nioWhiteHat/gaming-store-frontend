import { createContext, useState, useContext, type ReactNode } from "react";

// 1. DEFINITION: What data/functions are available?
export interface UserContextType {
    Username: string;
    Userid: string;
    Usertype: string;
    IsLoged: boolean;
    UsrimgUrl: string | null;
    Email: string|null;
    login: (name: string, imgurl: string, type: string, Email:string|null) => void;
    logout: () => void;
}


export const UserContext = createContext<UserContextType | undefined>(undefined);

export default function UserContextProvider({ children }: { children: ReactNode }) {
    // These are the "Real" values stored in memory
    const [Username, setUsername] = useState<string>("");
    const [Userid, setUid] = useState<string>("");
    const [Usertype, setUsrType] = useState<string>("guest"); // Fixed: string, not boolean
    const [IsLoged, setIsLoged] = useState<boolean>(false);
    const [UsrimgUrl, setImgUrl] = useState<string | null>(null);
    const [Email, setEmail] = useState<string | null>(null)

    
    const login = (name: string, imgurl: string, type: string, Email:string|null) => {
        setUsername(name);
        setImgUrl(imgurl);
        setUsrType(type);
        setIsLoged(true);
        setUid("12345"); // Simulate an ID for now
        setEmail(Email);
    };

    // Helper function to logout
    const logout = () => {
        setIsLoged(false);
        setUsername("");
        setEmail(null)
        setUsrType("guest");
    };

    // Pack everything into one object
    const value: UserContextType = {
        Username,
        Userid,
        Usertype,
        IsLoged,
        UsrimgUrl,
        Email,
        login,
        logout
    };

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}


export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserContextProvider");
    }
    return context;
}