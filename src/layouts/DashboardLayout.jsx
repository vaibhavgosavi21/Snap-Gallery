import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../components/Sidebar';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

const DashboardLayout = () => {
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Mobile nav could go here */}
            <div className="hidden md:block sticky top-0 h-screen">
                <div className="p-6 pb-0">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-black text-white p-1.5 rounded-lg">
                            <Camera size={20} />
                        </div>
                        <span className="font-bold text-lg tracking-tight">Lumina</span>
                    </Link>
                </div>
                <Sidebar />
            </div>
            <main className="flex-1 p-8 overflow-y-auto h-screen">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
