import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux'; // Fixed import
import { logoutUser } from '../redux/slices/authSlice';
import { LayoutGrid, Image, User, LogOut, Settings, Upload } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();
    const dispatch = useDispatch();

    const navItems = user?.role === 'admin' ? [
        { icon: LayoutGrid, label: 'Overview', path: '/admin' },
        { icon: Image, label: 'All Photos', path: '/admin/photos' },
        { icon: User, label: 'Users', path: '/admin/users' },
    ] : [
        { icon: LayoutGrid, label: 'My Photos', path: '/dashboard' },
        { icon: Upload, label: 'Upload', path: '/dashboard/upload' },
        { icon: User, label: 'Profile', path: '/dashboard/profile' },
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-100 min-h-screen p-6 flex flex-col">
            <div className="mb-8 flex items-center space-x-3 px-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {user?.name.charAt(0)}
                </div>
                <div>
                    <p className="font-semibold text-sm text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                </div>
            </div>

            <nav className="space-y-1 flex-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all',
                                isActive
                                    ? 'bg-black text-white shadow-lg shadow-gray-200'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            )}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-4 border-t border-gray-100">
                <button
                    onClick={() => dispatch(logoutUser())}
                    className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:text-red-600 w-full transition-colors rounded-xl hover:bg-red-50"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
