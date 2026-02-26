import React from 'react';

interface ServiceCardProps {
    title: string;
    description: string;
    onAction: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, onAction }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-gray-700 mb-4">{description}</p>
            <button 
                onClick={onAction} 
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            >
                Take Action
            </button>
        </div>
    );
};

export default ServiceCard;