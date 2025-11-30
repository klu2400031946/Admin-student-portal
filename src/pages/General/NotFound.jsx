import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/UI/Button';

export const NotFound = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-9xl font-bold text-blue-600">404</h1>
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Page Not Found</h2>
            <p className="text-gray-600 mt-2 mb-8">The page you are looking for doesn't exist or has been moved.</p>
            <Link to="/">
                <Button>Go Home</Button>
            </Link>
        </div>
    );
};
