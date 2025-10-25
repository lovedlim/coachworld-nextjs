'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Dashboard', icon: '📊' },
    { href: '/coaching', label: 'Coaching Report', icon: '💬' },
    { href: '/coaching/create', label: '코칭리포트 작성하기', icon: '✍️' },
    { href: '/coaching/ranking', label: 'Coaching Ranking', icon: '🏆' },
    { href: '/biz', label: 'Biz', icon: '📈' },
    { href: '/global', label: 'Global', icon: '🌍' },
    { href: '/survey', label: 'Survey', icon: '📋' },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-900 text-white z-50">
      {/* Top bar */}
      <div className="px-4 py-4 flex items-center justify-between md:hidden">
        <Link href="/" className="font-bold text-lg">
          Dongbu DNA
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-800 rounded"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:fixed md:left-0 md:top-0 md:w-64 md:h-screen md:bg-gray-900 md:pt-0 md:overflow-y-auto">
        <div className="px-6 py-6">
          <Link href="/" className="font-bold text-xl">
            🏢 Dongbu DNA
          </Link>
        </div>

        {/* User profile dropdown */}
        <div className="px-6 py-4 border-b border-gray-700">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              김
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">김태헌</p>
              <p className="text-xs text-gray-400">프로필</p>
            </div>
          </div>
        </div>

        {/* Navigation items */}
        <ul className="mt-6 space-y-2 px-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Contacts submenu */}
        <div className="mt-8 px-4 py-4 border-t border-gray-700">
          <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Contacts</p>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-gray-300 text-sm hover:text-white px-4 py-2 block">
                DNA 1st
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 text-sm hover:text-white px-4 py-2 block">
                DNA 2nd
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 text-sm hover:text-white px-4 py-2 block">
                DNA 3rd
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 text-sm hover:text-white px-4 py-2 block">
                DNA 4th
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 text-sm hover:text-white px-4 py-2 block">
                DNA 5th
              </a>
            </li>
          </ul>
        </div>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-4 border-t border-gray-700 bg-gray-800">
          <button className="w-full text-left px-4 py-2 text-gray-300 text-sm hover:text-white transition-colors">
            🚪 Log Out
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="mr-3">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
