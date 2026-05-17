import notfoundimage from '../images/notfound.jpg';
import '../css/notfound.css';
import { Link } from 'react-router-dom';

export const Notfound = () => {
    return (
        <div>
            <div className='notfound-center-page'>
                <img src={notfoundimage} alt='Not Found' className='notfound-center-img'/>
            </div>
            <h3 className='notfound-cnt'>The URL you've seen is not found! <Link to='/'>Click here</Link> to go home.</h3>
        </div>
    )
}