import React from 'react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { useMenuToggle } from '../helpers/useMenuToggle'; 


const Navbar = () => {
    const { isOpen, toggleMenu } = useMenuToggle();
    
    return (
        <nav className="bg-gray-700 p-4 mb-10">
            <div className="container mx-auto flex justify-between items-center">
                <a href="#" className="text-white" text-2xl font-bold>CloudCommerce</a>
                <ul className="flex space-x-4">
                    <li><a href="#" className="text-gray-300 hover:text-white">Productos</a></li>
                    <li><a href="#" className="text-gray-300 hover:text-white">Carrito</a></li>
                    <li><a href="#" className="text-gray-300 hover:text-white">Login</a></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;