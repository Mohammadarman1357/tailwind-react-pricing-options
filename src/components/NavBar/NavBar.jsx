import React from 'react';
import Links from './Links';

const navigationData = [
    {
        "id": 1,
        "name": "Home",
        "path": "/"
    },
    {
        "id": 2,
        "name": "About",
        "path": "/about"
    },
    {
        "id": 3,
        "name": "Services",
        "path": "/services"
    },
    {
        "id": 4,
        "name": "Blog",
        "path": "/blog"
    },
    {
        "id": 5,
        "name": "Contact",
        "path": "/contact"
    }
]


const NavBar = () => {
    return (
        <nav>
            <ul className='flex'>
                {
                    navigationData.map(route =>
                        <Links key={route.id} route={route}></Links>
                    )
                }
            </ul>
        </nav>
    );
};

export default NavBar;