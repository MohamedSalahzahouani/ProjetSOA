import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserGroupIcon, PlusIcon } from '@heroicons/react/24/outline'; // Assuming v2, will check.

// Heroicons might be v1 or v2. Since I just installed `@heroicons/react`, it likely v2.
// v2 import path is @heroicons/react/24/outline

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav style={{
            background: 'var(--card-bg)',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container flex-between" style={{ padding: '1rem 2rem' }}>
                <Link to="/" className="flex-row" style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: 'var(--primary-color)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none'
                }}>
                    <UserGroupIcon style={{ width: '28px', height: '28px' }} />
                    <span style={{ color: 'var(--text-primary)' }}>PeopleManager</span>
                </Link>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/" className={isActive('/') ? 'btn btn-secondary' : 'btn'} style={isActive('/') ? { background: '#f3f4f6' } : { color: 'var(--text-secondary)' }}>
                        List
                    </Link>
                    <Link to="/add" className="btn btn-primary">
                        <PlusIcon style={{ width: '18px', height: '18px' }} />
                        Add Person
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
