'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { StatusBadge, TradeStatus } from '@/components/ui/StatusBadge';
import { User, Star } from 'lucide-react';

interface TradeProps {
    id: string;
    type: 'BUY' | 'SELL';
    crypto: string;
    amount: string;
    price: string;
    paymentMethod: string;
    seller: string;
    sellerRating?: number;
    sellerTrades?: number;
    status?: TradeStatus;
    isVerified?: boolean; // User's verification status
}

export function TradeCard({ trade }: { trade: TradeProps }) {
    const isBuy = trade.type === 'BUY';
    const isVerified = trade.isVerified ?? false; // Default to false for demo

    return (
        <Card variant="elevated" className="hover:shadow-xl transition-shadow">
            <CardBody className="p-5 space-y-4">
                {/* Header with Type Badge and Status */}
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30">
                            {trade.type}
                        </span>
                        <span className="text-sm font-semibold text-white">{trade.crypto}</span>
                    </div>
                    {trade.status && <StatusBadge status={trade.status} />}
                </div>

                {/* Amount and Price */}
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-xs text-white/60 mb-1">Amount</p>
                        <p className="text-lg font-bold text-white">{trade.amount} {trade.crypto}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-white/60 mb-1">Price</p>
                        <p className="text-lg font-bold text-[#D4AF37]">${trade.price}</p>
                    </div>
                </div>

                {/* Seller Info */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                        <User className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-white">{trade.seller}</p>
                        <div className="flex items-center gap-2 text-xs text-white/60">
                            {trade.sellerRating && (
                                <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                                    <span>{trade.sellerRating.toFixed(1)}</span>
                                </div>
                            )}
                            {trade.sellerTrades && (
                                <span>• {trade.sellerTrades} trades</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Payment Method */}
                <div>
                    <p className="text-xs text-white/60 mb-1.5">Payment Method</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                        <span className="text-xs font-medium text-[#D4AF37]">{trade.paymentMethod}</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                    <Link href={`/trades/${trade.id}`} className="flex-1">
                        <Button
                            variant="secondary"
                            className="w-full text-xs"
                        >
                            View Details
                        </Button>
                    </Link>
                    <Button
                        variant={isBuy ? 'buy' : 'sell'}
                        className="flex-1 text-xs"
                        isDisabled={!isVerified}
                        tooltip={!isVerified ? "Complete wallet connection and KYC verification to trade" : undefined}
                    >
                        {isBuy ? 'Buy Now' : 'Sell Now'}
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}
