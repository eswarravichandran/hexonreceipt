import { useContext, useEffect } from 'react';
import { DataContext } from './DataProvider';
import { GenerateInvoice } from './GenerateInvoice'
import { useNavigate } from 'react-router-dom';

export const Home = () => {

    const navigate = useNavigate();
    const { userAuthenticated } = useContext(DataContext);
    
    useEffect(() => {
        if(!userAuthenticated) {
            navigate("/login", { replace: true });
        }
    });

    return (
        <GenerateInvoice/>
    )
}