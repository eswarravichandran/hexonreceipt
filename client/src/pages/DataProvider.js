import { createContext, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({children}) => {
    const [data, setData] = useState('PROFORMA');
    const [userAuthenticated, setUserAuthenticated] = useState(false);

    return (
        <DataContext.Provider value={{ data, setData, userAuthenticated, setUserAuthenticated}}>
            {children}
        </DataContext.Provider>
    );
}