'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Connect to backend API
        console.log('Logging in with', email, password);
        // Mock login success for now
        router.push('/dashboard');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-brand-base text-white">
            <div className="w-full max-w-md p-8 bg-gray-900 rounded-lg shadow-xl border border-gray-800">
                <h1 className="text-3xl font-bold mb-6 text-center text-brand-action">Login</h1>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-brand-action outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-brand-action outline-none"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-brand-action text-brand-base font-bold py-2 rounded hover:opacity-90 transition-opacity mt-4"
                    >
                        Login
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-brand-action hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
