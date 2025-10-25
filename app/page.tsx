'use client';

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useBalance } from 'wagmi';
import { GenerateContent } from './components/GenerateContent';
import { VerifyContent } from './components/VerifyContent';
import { TokenGatedFeatures } from './components/TokenGatedFeatures';
import { DocumentTextIcon, ShieldCheckIcon, KeyIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'verify' | 'features'>('generate');
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">X-Scribe AI</h1>
                <p className="text-sm text-gray-400">Powered by X Layer</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Immutable AI Content
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Proven, Paid & Powered by X Layer. Generate, verify, and monetize AI-created content with blockchain-backed provenance.
          </p>
        </div>

        {/* Balance Display */}
        {isConnected && balance && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Your OKB Balance</p>
                <p className="text-2xl font-bold text-white">
                  {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400 mb-1">Connected Address</p>
                <p className="text-sm text-blue-500 font-mono">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all ${
              activeTab === 'generate'
                ? 'text-blue-500 border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <DocumentTextIcon className="w-5 h-5" />
            Generate & Prove
          </button>
          <button
            onClick={() => setActiveTab('verify')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all ${
              activeTab === 'verify'
                ? 'text-blue-500 border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShieldCheckIcon className="w-5 h-5" />
            Verify Content
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all ${
              activeTab === 'features'
                ? 'text-blue-500 border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <KeyIcon className="w-5 h-5" />
            Premium Features
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
          {!isConnected ? (
            <div className="text-center py-12">
              <ShieldCheckIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Connect Your Wallet
              </h3>
              <p className="text-gray-400 mb-6">
                Connect your OKX Wallet to start using X-Scribe AI on X Layer
              </p>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'generate' && <GenerateContent />}
              {activeTab === 'verify' && <VerifyContent />}
              {activeTab === 'features' && <TokenGatedFeatures />}
            </>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Immutable Provenance
            </h3>
            <p className="text-gray-400 text-sm">
              Every piece of content is timestamped and hashed on X Layer, creating undeniable proof of creation and originality.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <DocumentTextIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Low-Cost Generation
            </h3>
            <p className="text-gray-400 text-sm">
              Pay only for what you use with micro-transactions in OKB. X Layer's low gas fees make every generation affordable.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
              <KeyIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Token-Gated Access
            </h3>
            <p className="text-gray-400 text-sm">
              Unlock advanced AI features and exclusive capabilities through NFT ownership on X Layer.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              © 2024 X-Scribe AI. Built on X Layer.
            </p>
            <div className="flex gap-6">
              <a
                href="https://www.okx.com/explorer/xlayer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Explorer
              </a>
              <a
                href="https://docs.xlayer.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
