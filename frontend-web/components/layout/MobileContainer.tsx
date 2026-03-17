import React from 'react';
import { cn } from '@/lib/utils';

interface MobileContainerProps {
    children: React.ReactNode;
    className?: string;
}

const MobileContainer: React.FC<MobileContainerProps> = ({ children, className }) => {
    return (
        <div className="min-h-screen w-full bg-black flex justify-center overflow-x-hidden">
            <div
                className={cn(
                    "w-full max-w-[480px] min-h-screen bg-background shadow-2xl relative flex flex-col",
                    className
                )}
            >
                {children}
            </div>
        </div>
    );
};

export default MobileContainer;
