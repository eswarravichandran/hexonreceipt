import { useContext, useEffect } from 'react';
import { DataContext } from './DataProvider';
import '../css/login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate();
    const { userAuthenticated, setUserAuthenticated } = useContext(DataContext);

    const handleAuthChange = (e) => {
        const { value } = e.target;
        if(value === process.env.REACT_APP_CODE) {
            setUserAuthenticated(true);
            navigate("/", { replace: true });
        }
    };

    useEffect(() => {
        if(userAuthenticated) {
            navigate("/", { replace: true });
        }
    });

    return (
        <>
        <div className='login-page'>
            <div>
                <label>Auth Code: </label>
                <input type='text' placeholder='Auth Code' onChange={handleAuthChange}/>
            </div>
        </div>
        </>
    )
}

export default Login