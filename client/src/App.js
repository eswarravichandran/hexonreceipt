import './App.css'
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Notfound } from './pages/Notfound';
import { Navbar } from './pages/Navbar';
import { Footer } from './pages/Footer';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login';

function App() {
    return (
        <div className="App">
        <>
            <ToastContainer
            position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"/>
            <div className='homepage'>
                <div className='maincnt'>
                    <Navbar/>
                    <Routes>
                        <Route path='/login' element={<Login/>}/>
                        <Route path='/' element={<Home/>}/>
                        <Route path='*' element={<Notfound/>}/>
                    </Routes>
                </div>
                <Footer/>
            </div>
        </>
        </div>
    );
}

export default App;