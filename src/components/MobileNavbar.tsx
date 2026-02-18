'use client';
import { Home, Settings, User, FileText } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const MobileNavbar = () => {
    const pathname = usePathname();

    const links = [
        { href: '/', icon: Home, label: 'Home' },
        { href: '/designs', icon: FileText, label: 'Designs' },
        { href: '/admin', icon: Settings, label: 'Admin' },
        { href: '/profile', icon: User, label: 'Profile' }
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#1e293b] border-t border-gray-700 shadow-lg z-50 md:hidden">
            <div className="flex justify-around items-center h-16">
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors w-full h-full relative ${isActive
                                    ? 'text-[#3b82f6] '
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {/* Active Indicator Background */}
                            {isActive && (
                                <span className="absolute inset-0 bg-blue-500/10 rounded-lg blur-sm scale-90 transition-transform"></span>
                            )}

                            <link.icon className={`h-6 w-6 mb-1 ${isActive ? 'stroke-current' : ''}`} />
                            <span className={`text-[10px] sm:text-xs font-medium ${isActive ? 'font-bold' : ''}`}>
                                {link.label}
                            </span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    );
};

export default MobileNavbar;
