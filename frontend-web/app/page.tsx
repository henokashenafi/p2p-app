'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ArrowUpRight, ArrowDownLeft, Plus, Banknote, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { useTradeHistory } from '@/lib/hooks/useTradeHistory';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const { address, isConnected } = useAccount();
  const { data: balanceData, isLoading: isBalanceLoading } = useBalance({
    address: address,
  });

  const { data: trades, isLoading: isTradesLoading } = useTradeHistory();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Format balance to 4 decimals
  const formattedBalance = balanceData
    ? parseFloat(balanceData.formatted).toFixed(4)
    : '0.0000';

  const showBalance = isMounted && !isBalanceLoading;
  const showTrades = isMounted && !isTradesLoading;

  const formatTradeDate = (value: string | number | Date) =>
    new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(new Date(value));

  return (
    <PageTransition>
      <div className="p-4 space-y-6 pb-28">
        {/* Header */}
        <header className="flex justify-between items-center py-2">
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
              <span className="text-[#D4AF37] font-bold text-xs">K</span>
            </div>
            <h1 className="font-bold text-lg text-white">Kryptex</h1>
          </div>

          {/* Desktop Header Title */}
          <h2 className="hidden md:block text-2xl font-bold text-white">Dashboard</h2>

          <div className="scale-90 origin-right">
            <ConnectButton showBalance={false} chainStatus="icon" accountStatus="avatar" />
          </div>
        </header>

        {/* Balance Card */}
        <div className="w-full h-48 rounded-3xl bg-gradient-to-br from-black to-[#D4AF37]/20 p-6 flex flex-col justify-between shadow-xl shadow-black/40 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300 border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-white/10 transition-colors"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl"></div>

          <div className="relative z-10">
            <p className="text-white/80 text-sm font-medium">Total Balance</p>
            <div className="flex items-end gap-2 mt-1">
              {!showBalance ? (
                <div className="h-10 w-32 bg-white/20 animate-pulse rounded-lg"></div>
              ) : (
                <>
                  <h2 className="text-4xl font-bold text-white">
                    {isConnected ? formattedBalance : '0.00'}
                  </h2>
                  <span className="text-lg font-medium text-[#D4AF37] mb-1">
                    {balanceData?.symbol || 'ETH'}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="relative z-10 flex gap-4">
            <div className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs text-white font-medium">
              {isConnected ? 'Wallet Connected' : 'Connect Wallet'}
            </div>
          </div>
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-4 gap-4">
          <ActionButton icon={ArrowUpRight} label="Send" color="bg-[#D4AF37]/10 text-[#D4AF37]" />
          <ActionButton icon={ArrowDownLeft} label="Receive" color="bg-[#D4AF37]/10 text-[#D4AF37]" />
          <ActionButton icon={Plus} label="Buy" color="bg-[#D4AF37]/10 text-[#D4AF37]" />
          <ActionButton icon={Banknote} label="Sell" color="bg-[#D4AF37]/10 text-[#D4AF37]" />
        </div>

        {/* Quick Actions / Banners */}
        <div className="glass-card p-4 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white">P2P Trading</h3>
            <p className="text-xs text-white/60">Buy & Sell with 0% fees</p>
          </div>
          <Link href="/trade" className="px-4 py-2 bg-[#D4AF37] rounded-xl text-xs font-bold text-black hover:opacity-90 transition-colors">
            Trade Now
          </Link>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-white">Recent Activity</h3>
            <Link href="/history" className="text-[#D4AF37] text-sm hover:opacity-80">See All</Link>
          </div>

          <div className="space-y-3">
            {!showTrades ? (
              <div className="flex justify-center p-8">
                <Loader2 className="animate-spin text-[#D4AF37]" />
              </div>
            ) : trades && trades.length > 0 ? (
              trades.slice(0, 5).map((trade: any) => (
                <TransactionItem
                  key={trade.id}
                  type={trade.type === 'BUY' ? 'Buy Order' : 'Sell Order'}
                  amount={`${trade.type === 'BUY' ? '+' : '-'} ${trade.amount} ${trade.crypto_type}`}
                  value={`$${(trade.amount * trade.price * (trade.crypto_type === 'ETH' ? 2500 : 1)).toFixed(2)}`} // Mock USD conversion
                  date={trade.created_at ? formatTradeDate(trade.created_at) : '—'}
                  status={trade.status}
                  icon={trade.type === 'BUY' ? Plus : Banknote}
                  iconColor="bg-[#D4AF37]/15 text-[#D4AF37]"
                />
              ))
            ) : (
              <div className="text-center py-8 text-white/60 text-sm">
                No recent activity found.
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

const ActionButton = ({ icon: Icon, label, color }: { icon: any, label: string, color: string }) => (
  <button className="flex flex-col items-center gap-2 group">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-active:scale-95 ${color}`}>
      <Icon size={24} />
    </div>
    <span className="text-xs font-medium text-white/60 group-hover:text-white">{label}</span>
  </button>
);

const TransactionItem = ({ type, amount, value, date, status, icon: Icon, iconColor }: any) => (
  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconColor}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="font-medium text-white">{type}</p>
        <p className="text-xs text-white/60">{date} • {status}</p>
      </div>
    </div>
    <div className="text-right">
      <p className={`font-medium ${amount.startsWith('+') ? 'text-[#D4AF37]' : 'text-white'}`}>{amount}</p>
      <p className="text-xs text-white/60">{value}</p>
    </div>
  </div>
);
