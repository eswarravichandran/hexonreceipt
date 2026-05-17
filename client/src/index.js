import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { DataProvider } from './pages/DataProvider';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <DataProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </DataProvider>
    </React.StrictMode>
);