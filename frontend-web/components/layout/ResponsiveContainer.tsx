import React from 'react';
import BottomNav from './BottomNav';

interface ResponsiveContainerProps {
    children: React.ReactNode;
    className?: string;
}

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({ children, className }) => {
    return (
        <div className="min-h-screen w-full bg-black flex flex-col text-white relative">
            {/* Main Content Area - No Sidebar */}
            <div className="flex-1 w-full bg-black overflow-y-auto">
                <div className="w-full bg-background relative flex flex-col mx-auto min-h-screen">
                    {children}
                </div>
            </div>

            {/* Bottom Nav - Visible on all screens */}
            <BottomNav />
        </div>
    );
};

export default ResponsiveContainer;
