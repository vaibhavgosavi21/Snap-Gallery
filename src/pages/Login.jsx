import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser } from '../redux/slices/authSlice';
import { Camera } from 'lucide-react';

const Login = ({ isRegister }) => {
    const [email, setEmail] = useState('admin@example.com'); // Pre-fill for demo
    const [password, setPassword] = useState('password123'); // Pre-fill for demo
    const [name, setName] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, isLoading, error } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            navigate(user.role === 'admin' ? '/admin' : '/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isRegister) {
            dispatch(registerUser({ name, email, password, role: 'photographer' }));
        } else {
            dispatch(loginUser({ email, password }));
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="bg-black text-white p-3 rounded-xl">
                        <Camera size={32} />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    {isRegister ? 'Create your account' : 'Sign in to your account'}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Or{' '}
                    <Link to={isRegister ? '/login' : '/register'} className="font-medium text-indigo-600 hover:text-indigo-500">
                        {isRegister ? 'sign in to existing account' : 'create a new account'}
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {isRegister && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <div className="mt-1">
                                    <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="input-field" />
                                </div>
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                            <div className="mt-1">
                                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input-field" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                            <div className="mt-1">
                                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input-field" />
                            </div>
                        </div>

                        {error && (
                            <div className="text-red-500 text-sm bg-red-50 p-2 rounded">{error}</div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 transition-all"
                            >
                                {isLoading ? 'Processing...' : (isRegister ? 'Sign up' : 'Sign in')}
                            </button>
                        </div>
                    </form>

                    {!isRegister && (
                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
                                <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Demo Credentials</span></div>
                            </div>
                            <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-center">
                                <div className="bg-gray-50 p-2 rounded cursor-pointer hover:bg-gray-100" onClick={() => { setEmail('admin@example.com'); setPassword('password123'); }}>
                                    <p className="font-bold">Admin</p>
                                    <p>admin@example.com</p>
                                </div>
                                <div className="bg-gray-50 p-2 rounded cursor-pointer hover:bg-gray-100" onClick={() => { setEmail('john@example.com'); setPassword('password123'); }}>
                                    <p className="font-bold">Photographer</p>
                                    <p>john@example.com</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
