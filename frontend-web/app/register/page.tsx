'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ username?: string; email?: string; password?: string }>({});
    const router = useRouter();

    const validateForm = () => {
        const newErrors: typeof errors = {};

        // Username validation
        if (!username) {
            newErrors.username = 'Username is required';
        } else if (username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Password validation
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, and numbers';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // TODO: Connect to backend API
        console.log('Registering with', username, email, password);
        // Mock register success for now
        router.push('/login');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D4AF37] mb-4">
                        <span className="text-2xl font-bold text-black">K</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
                    <p className="text-white/60">Join the P2P trading platform</p>
                </div>

                <Card variant="elevated" className="p-6">
                    <CardBody className="p-0">
                        <form onSubmit={handleRegister} className="space-y-5">
                            <Input
                                type="text"
                                label="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                error={errors.username}
                                placeholder="Enter your username"
                                required
                            />

                            <Input
                                type="email"
                                label="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                error={errors.email}
                                placeholder="Enter your email"
                                required
                            />

                            <Input
                                type="password"
                                label="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                error={errors.password}
                                helperText="At least 8 characters with uppercase, lowercase, and numbers"
                                placeholder="Create a strong password"
                                required
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full text-sm"
                            >
                                Create Account
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-white/60">
                                Already have an account?{' '}
                                <Link href="/login" className="text-[#D4AF37] hover:opacity-80 font-semibold">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </CardBody>
                </Card>

                <p className="mt-6 text-center text-xs text-white/50">
                    By creating an account, you agree to our{' '}
                    <a href="#" className="text-[#D4AF37] hover:underline">Terms of Service</a>
                    {' '}and{' '}
                    <a href="#" className="text-[#D4AF37] hover:underline">Privacy Policy</a>
                </p>
            </div>
        </div>
    );
}
