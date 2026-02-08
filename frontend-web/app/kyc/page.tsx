'use client';

import { useState } from 'react';

export default function KYCPage() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState('PENDING'); // PENDING, APPROVED

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        // TODO: Upload to backend
        console.log('Uploading KYC:', file);
        setStatus('APPROVED');
    };

    return (
        <div className="flex min-h-screen flex-col items-center p-8 bg-brand-base text-white">
            <div className="w-full max-w-2xl bg-gray-900 p-8 rounded-lg shadow-xl border border-gray-800">
                <h1 className="text-3xl font-bold mb-6 text-brand-action">KYC Verification</h1>

                {status === 'APPROVED' ? (
                    <div className="bg-green-900/30 border border-green-500/50 p-4 rounded text-green-400">
                        You are verified! You can now post and accept trades.
                    </div>
                ) : (
                    <form onSubmit={handleUpload} className="space-y-6">
                        <p className="text-gray-300">
                            To start trading, please upload a government-issued ID.
                        </p>

                        <div className="border-2 border-dashed border-gray-700 rounded-lg p-12 text-center hover:border-brand-action transition-colors cursor-pointer">
                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                className="hidden"
                                id="kyc-upload"
                            />
                            <label htmlFor="kyc-upload" className="cursor-pointer">
                                {file ? (
                                    <span className="text-brand-action">{file.name}</span>
                                ) : (
                                    <span className="text-gray-500">Click to upload ID Document</span>
                                )}
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={!file}
                            className="w-full bg-brand-action text-brand-base font-bold py-3 rounded hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Submit Verification
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
