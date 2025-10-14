// app/dashboard/page.js
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [showQuickShorten, setShowQuickShorten] = useState(false);
  const [url, setUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Stats data
  const stats = [
    {
      title: 'Total Clicks',
      value: '12,458',
      change: '+12.4%',
      trend: 'up',
      icon: '👆',
      color: 'blue'
    },
    {
      title: 'Active Links',
      value: '47',
      change: '+3 new',
      trend: 'up',
      icon: '🔗',
      color: 'green'
    },
    {
      title: 'Click Rate',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: '📈',
      color: 'purple'
    },
    {
      title: 'Avg. Response Time',
      value: '142ms',
      change: '-12ms',
      trend: 'down',
      icon: '⚡',
      color: 'orange'
    }
  ];

  // Recent links data
  const recentLinks = [
    { 
      id: 1, 
      shortUrl: 'short.ly/product-launch', 
      originalUrl: 'https://example.com/product-launch-page',
      clicks: 1245,
      date: '2024-01-15',
      status: 'active'
    },
    { 
      id: 2, 
      shortUrl: 'short.ly/blog-post', 
      originalUrl: 'https://example.com/blog/awesome-post',
      clicks: 867,
      date: '2024-01-14',
      status: 'active'
    },
    { 
      id: 3, 
      shortUrl: 'short.ly/promo-code', 
      originalUrl: 'https://example.com/promotions/summer-sale',
      clicks: 542,
      date: '2024-01-13',
      status: 'active'
    }
  ];

  // Menu items
  const menuItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'links', icon: '🔗', label: 'My Links' },
    { id: 'analytics', icon: '📈', label: 'Analytics' },
    { id: 'domains', icon: '🌐', label: 'Domains' },
    { id: 'qr-codes', icon: '📱', label: 'QR Codes' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  // Handle URL shortening
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const slug = customSlug || Math.random().toString(36).substring(2, 8);
      setShortenedUrl(`https://short.ly/${slug}`);
      setIsLoading(false);
    }, 1500);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl);
    alert('Copied to clipboard!');
  };

  // Quick Shorten Modal Component
  const QuickShortenModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Shorten New URL</h2>
          <button
            onClick={() => setShowQuickShorten(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Destination URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/very-long-url"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Slug (optional)
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                short.ly/
              </span>
              <input
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="my-custom-link"
                className="flex-1 min-w-0 px-4 py-3 border border-gray-300 rounded-r-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                pattern="[a-zA-Z0-9-_]+"
                title="Only letters, numbers, hyphens, and underscores allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Shortening...' : 'Create Short Link'}
          </button>
        </form>

        {shortenedUrl && (
          <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
            <p className="text-sm text-green-800 mb-2">Your shortened URL:</p>
            <div className="flex items-center space-x-2">
              <code className="flex-1 text-green-700 font-mono text-sm bg-green-100 px-3 py-2 rounded">
                {shortenedUrl}
              </code>
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render different content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-${stat.color}-50`}>
                      <span className="text-2xl">{stat.icon}</span>
                    </div>
                    <div className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart and Recent Links */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Clicks Overview</h3>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <div className="text-4xl mb-2">📈</div>
                      <p>Analytics Chart</p>
                      <p className="text-sm">Clicks over time visualization</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Links</h3>
                    <Link href="/dashboard/links" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View All
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {recentLinks.slice(0, 3).map((link) => (
                      <div key={link.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {link.shortUrl}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {link.clicks} clicks
                          </p>
                        </div>
                        <div className={`w-2 h-2 rounded-full ${
                          link.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Top Performing Links */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Top Performing Links</h3>
                <Link href="/dashboard/links" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentLinks.map((link) => (
                  <div key={link.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {link.shortUrl}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {link.originalUrl}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{link.clicks.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">clicks</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'links':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">My Links</h2>
              <button
                onClick={() => setShowQuickShorten(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                <span>+</span>
                <span>Create New Link</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-900">Short URL</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-900">Original URL</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-900">Clicks</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-900">Created</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLinks.map((link) => (
                    <tr key={link.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-blue-600 font-medium">{link.shortUrl}</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600 max-w-xs truncate">
                        {link.originalUrl}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-900">{link.clicks.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        {new Date(link.date).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon</h3>
            <p className="text-gray-600">This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">URL</span>
                </div>
                <span className="font-bold text-xl text-gray-900">Shortly</span>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">Dashboard</h1>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowQuickShorten(true)}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <span>+</span>
                <span>Create New</span>
              </button>

              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">JD</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40 transform -translate-x-full lg:translate-x-0 transition-transform">
          <div className="p-6 border-b border-gray-200">
            <div className="text-xs text-gray-500">Welcome back,</div>
            <div className="font-semibold text-gray-900">John Doe</div>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600 border border-blue-100'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white">
              <div className="text-sm font-semibold mb-2">Upgrade to Pro</div>
              <p className="text-xs text-purple-100 mb-3">
                Get advanced analytics and custom domains
              </p>
              <button className="w-full bg-white text-purple-600 text-xs font-semibold py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors">
                Upgrade Now
              </button>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                {activeTab === 'overview' ? 'Dashboard Overview' : 
                 activeTab === 'links' ? 'My Links' : 
                 menuItems.find(item => item.id === activeTab)?.label}
              </h1>
              <p className="text-gray-600 mt-2">
                {activeTab === 'overview' && "Here's what's happening with your links today."}
                {activeTab === 'links' && 'Manage and track your shortened URLs.'}
                {!['overview', 'links'].includes(activeTab) && `Manage your ${activeTab} settings and preferences.`}
              </p>
            </div>
            
            {activeTab === 'overview' && (
              <button
                onClick={() => setShowQuickShorten(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
              >
                <span>+</span>
                <span>Shorten New URL</span>
              </button>
            )}
          </div>

          {/* Content */}
          {renderTabContent()}
        </main>
      </div>

      {/* Quick Shorten Modal */}
      {showQuickShorten && <QuickShortenModal />}

      {/* Mobile menu button */}
      <button className="fixed bottom-4 right-4 lg:hidden w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
}