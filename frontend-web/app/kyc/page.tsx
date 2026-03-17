'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Upload, CheckCircle, FileText, AlertCircle, Shield } from 'lucide-react';

type KYCStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export default function KYCPage() {
    const router = useRouter();
    const [idFront, setIdFront] = useState<File | null>(null);
    const [idBack, setIdBack] = useState<File | null>(null);
    const [selfie, setSelfie] = useState<File | null>(null);
    const [status, setStatus] = useState<KYCStatus>('PENDING');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!idFront) return;

        setIsSubmitting(true);
        // TODO: Upload to backend
        console.log('Uploading KYC:', { idFront, idBack, selfie });

        // Simulate upload delay
        setTimeout(() => {
            setStatus('APPROVED');
            setIsSubmitting(false);

            // Redirect to dashboard after approval
            setTimeout(() => {
                router.push('/');
            }, 2000);
        }, 1500);
    };

    const FileUploadBox = ({
        label,
        file,
        onChange,
        required = false
    }: {
        label: string;
        file: File | null;
        onChange: (file: File | null) => void;
        required?: boolean;
    }) => (
        <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
                {label} {required && <span className="text-[#D4AF37]">*</span>}
            </label>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-[#D4AF37] transition-all cursor-pointer bg-black">
                <input
                    type="file"
                    onChange={(e) => onChange(e.target.files?.[0] || null)}
                    className="hidden"
                    id={`upload-${label.replace(/\s/g, '-')}`}
                    accept="image/*,.pdf"
                />
                <label htmlFor={`upload-${label.replace(/\s/g, '-')}`} className="cursor-pointer">
                    {file ? (
                        <div className="flex items-center justify-center gap-2">
                            <FileText className="w-5 h-5 text-[#D4AF37]" />
                            <span className="text-sm text-white font-medium">{file.name}</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <Upload className="w-8 h-8 text-white/50" />
                            <span className="text-sm text-white/60">Click to upload</span>
                            <span className="text-xs text-white/40">PDF, JPG, PNG (max 5MB)</span>
                        </div>
                    )}
                </label>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
            <div className="w-full max-w-2xl">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D4AF37] mb-4">
                        <Shield className="w-8 h-8 text-black" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">KYC Verification</h1>
                    <p className="text-white/60">Complete verification to start trading</p>
                </div>

                <Card variant="elevated" className="p-6">
                    <CardBody className="p-0">
                        {status === 'APPROVED' ? (
                            <div className="text-center py-8 space-y-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D4AF37]/10 mb-4 border border-[#D4AF37]/30">
                                    <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
                                </div>
                                <h2 className="text-2xl font-bold text-white">Verification Approved!</h2>
                                <p className="text-white/60">
                                    You can now post and accept trades on the platform.
                                </p>
                                <p className="text-sm text-white/50">Redirecting to dashboard...</p>
                            </div>
                        ) : status === 'REJECTED' ? (
                            <div className="text-center py-8 space-y-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D4AF37]/10 mb-4 border border-[#D4AF37]/30">
                                    <AlertCircle className="w-10 h-10 text-[#D4AF37]" />
                                </div>
                                <h2 className="text-2xl font-bold text-white">Verification Rejected</h2>
                                <p className="text-white/60">
                                    Please resubmit your documents with clear, valid information.
                                </p>
                                <Button variant="primary" onClick={() => setStatus('PENDING')}>
                                    Resubmit Documents
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleUpload} className="space-y-6">
                                {/* Info Box */}
                                <div className="p-4 rounded-xl bg-black border border-[#D4AF37]/30">
                                    <div className="flex gap-3">
                                        <div className="flex-shrink-0">
                                            <svg className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-white mb-1">Required Documents</h3>
                                            <ul className="text-xs text-white/60 space-y-1">
                                                <li>• Government-issued ID (front and back)</li>
                                                <li>• Optional: Selfie for liveness verification</li>
                                                <li>• All documents must be clear and readable</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <FileUploadBox
                                    label="ID Front"
                                    file={idFront}
                                    onChange={setIdFront}
                                    required
                                />

                                <FileUploadBox
                                    label="ID Back"
                                    file={idBack}
                                    onChange={setIdBack}
                                />

                                <FileUploadBox
                                    label="Selfie (Optional)"
                                    file={selfie}
                                    onChange={setSelfie}
                                />

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-full text-sm"
                                    isDisabled={!idFront || isSubmitting}
                                    tooltip={!idFront ? "Please upload at least the front of your ID" : undefined}
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
                                </Button>

                                <p className="text-xs text-center text-white/50">
                                    Your information is encrypted and securely stored. We comply with all data protection regulations.
                                </p>
                            </form>
                        )}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
