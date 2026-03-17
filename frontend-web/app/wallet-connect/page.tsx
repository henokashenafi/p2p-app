'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Wallet, CheckCircle, AlertCircle } from 'lucide-react';

export default function WalletConnectPage() {
    const router = useRouter();
    const { address, isConnected } = useAccount();
    const [isVerified, setIsVerified] = useState(false);

    const handleContinue = () => {
        if (isConnected) {
            // In a real app, you'd verify the wallet on the backend
            setIsVerified(true);
            setTimeout(() => {
                router.push('/kyc');
            }, 1500);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D4AF37] mb-4">
                        <Wallet className="w-8 h-8 text-black" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Connect Your Wallet</h1>
                    <p className="text-white/60">Connect your crypto wallet to start trading</p>
                </div>

                <Card variant="elevated" className="p-6">
                    <CardBody className="p-0 space-y-6">
                        {/* Status Indicator */}
                        <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-black border border-white/10">
                            {!isConnected && (
                                <>
                                    <AlertCircle className="w-5 h-5 text-[#D4AF37]" />
                                    <span className="text-sm font-medium text-white/70">Not Connected</span>
                                </>
                            )}
                            {isConnected && !isVerified && (
                                <>
                                    <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                                    <span className="text-sm font-medium text-white/70">Connected</span>
                                </>
                            )}
                            {isVerified && (
                                <>
                                    <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                                    <span className="text-sm font-medium text-white/70">Verified</span>
                                </>
                            )}
                        </div>

                        {/* Info Box */}
                        <div className="p-4 rounded-xl bg-black border border-[#D4AF37]/30">
                            <div className="flex gap-3">
                                <div className="flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-white mb-1">Why connect a wallet?</h3>
                                    <p className="text-xs text-white/60">
                                        You must connect a crypto wallet to post or accept trades. This ensures secure escrow transactions on the blockchain.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Wallet Connection */}
                        <div className="space-y-4">
                            <div className="flex justify-center">
                                <ConnectButton
                                    showBalance={false}
                                    chainStatus="icon"
                                    accountStatus={isConnected ? "full" : "avatar"}
                                />
                            </div>

                            {isConnected && address && (
                                <div className="p-3 rounded-xl bg-black border border-[#D4AF37]/30">
                                    <p className="text-xs text-white/60 mb-1">Connected Address:</p>
                                    <p className="text-sm font-mono text-white break-all">
                                        {address}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Continue Button */}
                        <Button
                            variant="primary"
                            className="w-full text-sm"
                            onClick={handleContinue}
                            isDisabled={!isConnected}
                            tooltip="Please connect your wallet first"
                        >
                            {isVerified ? 'Redirecting to KYC...' : 'Continue to KYC Verification'}
                        </Button>

                        <p className="text-xs text-center text-white/50">
                            Supported wallets: MetaMask, WalletConnect, Coinbase Wallet
                        </p>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
