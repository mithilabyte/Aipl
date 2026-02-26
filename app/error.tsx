'use client';
import React from 'react';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-red-100">
            <h1 className="text-4xl font-bold text-red-600">Something went wrong!</h1>
            <p className="mt-4 text-lg text-gray-700">We're sorry for the inconvenience. Please try again later.</p>
        </div>
    );
};

export default ErrorPage;