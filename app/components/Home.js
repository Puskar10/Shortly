// app/page.js
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
    const [url, setUrl] = useState('');
    const [customSlug, setCustomSlug] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const generateShortUrl = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!url) {
            setError('Please enter a URL');
            return;
        }

        // Validate URL format
        try {
            new URL(url);
        } catch {
            setError('Please enter a valid URL (include http:// or https://)');
            return;
        }

        if (customSlug && !/^[a-zA-Z0-9-_]+$/.test(customSlug)) {
            setError('Custom slug can only contain letters, numbers, hyphens, and underscores');
            return;
        }

        setIsLoading(true);

        try {
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "url": url,
                "shorturl": customSlug
            });

            const response = await fetch("/api/generate", {
                method: "POST",
                headers: myHeaders,
                body: raw,
            });

            const result = await response.json();

            if (response.ok) {
                const fullShortUrl = `${process.env.NEXT_PUBLIC_HOST || 'https://short.ly'}/${customSlug || result.slug}`;
                setShortUrl(fullShortUrl);
                setUrl("");
                setCustomSlug("");
            } else {
                setError(result.message || 'Failed to generate short URL');
            }
        } catch (error) {
            console.error('Error:', error);
            setError('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const features = [
        {
            icon: '⚡',
            title: 'Lightning Fast',
            description: 'Create short links instantly with our optimized platform'
        },
        {
            icon: '📊',
            title: 'Advanced Analytics',
            description: 'Track clicks, geographic data, and referral sources'
        },
        {
            icon: '🔒',
            title: 'Secure & Reliable',
            description: 'Enterprise-grade security with 99.9% uptime guarantee'
        },
        {
            icon: '🎨',
            title: 'Custom Domains',
            description: 'Use your own domain for branded short links'
        },
        {
            icon: '📱',
            title: 'QR Codes',
            description: 'Generate QR codes for your shortened URLs'
        },
        {
            icon: '🔔',
            title: 'Real-time Alerts',
            description: 'Get notified about your link performance'
        }
    ];

    const stats = [
        { number: '10M+', label: 'Links Created' },
        { number: '500M+', label: 'Clicks Tracked' },
        { number: '99.9%', label: 'Uptime' },
        { number: '50+', label: 'Countries' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navigation */}
            <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">S</span>
                            </div>
                            <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Shortly
                            </span>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                                Features
                            </Link>
                            <Link href="/pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                                Pricing
                            </Link>
                            <Link href="/analytics" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                                Analytics
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link 
                                href="/login" 
                                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link 
                                href="/signup" 
                                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-200"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-8">
                            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
                            <span className="text-blue-700 font-medium text-sm">
                                Trusted by 10,000+ businesses worldwide
                            </span>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                            Shorten Links.
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                                Amplify Impact.
                            </span>
                        </h1>
                        
                        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            The most powerful URL shortener with advanced analytics, custom domains, 
                            and enterprise-grade features. Transform long URLs into memorable, shareable links.
                        </p>

                        {/* URL Shortener Form */}
                        <div className="max-w-3xl mx-auto mb-16">
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-200/50">
                                <form onSubmit={generateShortUrl} className="space-y-6">
                                    {/* Main URL Input */}
                                    <div>
                                        <label htmlFor="url" className="block text-sm font-semibold text-gray-700 mb-3 text-left">
                                            Destination URL *
                                        </label>
                                        <div className="relative">
                                            <input
                                                id="url"
                                                type="url"
                                                value={url}
                                                onChange={(e) => {
                                                    setUrl(e.target.value);
                                                    setError('');
                                                }}
                                                placeholder="https://example.com/very-long-url-that-needs-shortening"
                                                className="w-full px-6 py-5 border-2 border-gray-200 rounded-2xl text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all duration-200 bg-white/50 backdrop-blur-sm"
                                                required
                                                disabled={isLoading}
                                            />
                                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Custom Slug Input */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label htmlFor="customSlug" className="block text-sm font-semibold text-gray-700 text-left">
                                                Custom Short Link
                                            </label>
                                            <span className="text-sm text-gray-500">Optional</span>
                                        </div>
                                        <div className="flex rounded-2xl border-2 border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm">
                                            <span className="inline-flex items-center px-4 border-r-2 border-gray-200 bg-gray-50 text-gray-600 text-lg font-medium rounded-l-2xl">
                                                short.ly/
                                            </span>
                                            <input
                                                id="customSlug"
                                                type="text"
                                                value={customSlug}
                                                onChange={(e) => {
                                                    setCustomSlug(e.target.value);
                                                    setError('');
                                                }}
                                                placeholder="my-custom-link"
                                                className="flex-1 min-w-0 px-6 py-5 text-lg bg-transparent border-0 focus:ring-0"
                                                pattern="[a-zA-Z0-9-_]+"
                                                title="Only letters, numbers, hyphens, and underscores allowed"
                                                disabled={isLoading}
                                            />
                                        </div>
                                        <p className="text-sm text-gray-500 mt-2 text-left">
                                            Letters, numbers, hyphens, and underscores only. Leave blank for auto-generation.
                                        </p>
                                    </div>

                                    {/* Error Message */}
                                    {error && (
                                        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-3">
                                            <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </div>
                                            <p className="text-red-700 font-medium">{error}</p>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full px-8 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                        {isLoading ? (
                                            <div className="flex items-center justify-center space-x-3">
                                                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Creating your short link...</span>
                                            </div>
                                        ) : (
                                            <span className="relative flex items-center justify-center space-x-2">
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                                </svg>
                                                <span>Shorten URL</span>
                                            </span>
                                        )}
                                    </button>
                                </form>

                                {/* Result Display */}
                                {shortUrl && (
                                    <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-200 animate-slide-up">
                                        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-green-800 mb-2 flex items-center">
                                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                                    Your shortened URL is ready!
                                                </p>
                                                <div className="flex items-center space-x-3">
                                                    <p className="text-xl font-mono font-semibold text-green-900 break-all">
                                                        {shortUrl}
                                                    </p>
                                                    <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full flex items-center space-x-1">
                                                        <span>Live</span>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={copyToClipboard}
                                                    className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                                                >
                                                    {copied ? (
                                                        <>
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            <span>Copied!</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                            </svg>
                                                            <span>Copy</span>
                                                        </>
                                                    )}
                                                </button>
                                                <button className="p-3 border-2 border-gray-300 text-gray-600 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Quick Actions */}
                                        <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-green-200">
                                            <button className="flex items-center space-x-3 px-4 py-3 text-gray-700 bg-white rounded-xl hover:bg-gray-50 hover:text-blue-600 transition-all duration-200 border border-gray-200 shadow-sm">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                                                </svg>
                                                <span>Generate QR Code</span>
                                            </button>
                                            <button className="flex items-center space-x-3 px-4 py-3 text-gray-700 bg-white rounded-xl hover:bg-gray-50 hover:text-green-600 transition-all duration-200 border border-gray-200 shadow-sm">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                </svg>
                                                <span>View Analytics</span>
                                            </button>
                                            <button className="flex items-center space-x-3 px-4 py-3 text-gray-700 bg-white rounded-xl hover:bg-gray-50 hover:text-purple-600 transition-all duration-200 border border-gray-200 shadow-sm">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                                </svg>
                                                <span>Share Link</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3 group-hover:scale-110 transition-transform duration-300">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-600 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                            Powerful Features
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Everything you need to create, manage, and analyze your shortened URLs 
                            with enterprise-grade performance and security.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div 
                                key={index} 
                                className="group p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl border border-gray-200/50 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center space-x-2 group-hover:translate-x-2 transition-transform duration-300">
                                        <span>Learn more</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                        Ready to Transform Your Links?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join thousands of marketers, developers, and businesses using Shortly 
                        to optimize their links and track performance.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <Link
                            href="/signup"
                            className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                        >
                            Start Free Today
                        </Link>
                        <Link
                            href="/demo"
                            className="px-10 py-5 border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
                        >
                            Watch Demo
                        </Link>
                    </div>
                    <p className="text-blue-200 mt-6 text-lg">
                        No credit card required • Free forever plan available
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">S</span>
                                </div>
                                <span className="font-bold text-2xl">Shortly</span>
                            </div>
                            <p className="text-gray-400 leading-relaxed">
                                The most powerful URL shortener with advanced analytics and enterprise-grade features.
                            </p>
                        </div>
                        
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Product</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                                <li><Link href="/analytics" className="hover:text-white transition-colors">Analytics</Link></li>
                                <li><Link href="/api" className="hover:text-white transition-colors">API</Link></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Resources</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
                                <li><Link href="/support" className="hover:text-white transition-colors">Support</Link></li>
                                <li><Link href="/status" className="hover:text-white transition-colors">Status</Link></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Company</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-400 mb-4 md:mb-0">
                            © 2024 Shortly. All rights reserved.
                        </div>
                        <div className="flex space-x-6">
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Twitter</span>
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                </svg>
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">GitHub</span>
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}