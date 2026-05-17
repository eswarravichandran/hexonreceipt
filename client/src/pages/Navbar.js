import { Link } from 'react-router-dom';
import '../css/home.css';
import hexonlogo from '../images/hexonlogo.png';
import { useContext } from 'react';
import { DataContext } from './DataProvider';

export const Navbar = () => {

    const { setData } = useContext(DataContext);

    const handleOptionChange = (e) => {
        const { value } = e.target;
        setData(value);
    };

    return (
        <div className='navbar'>
            <Link to='/'><img src={ hexonlogo } alt='Hexon Logo'/></Link>
            <div>
                <select name='option' onChange={handleOptionChange}>
                    <option value='PROFORMA'>PROFORMA</option>
                    <option value='INVOICE'>INVOICE</option>
                </select>
            </div>
        </div>
    )
}