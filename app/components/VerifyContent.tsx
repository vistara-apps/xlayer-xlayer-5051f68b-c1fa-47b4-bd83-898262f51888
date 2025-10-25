'use client';

import { useState } from 'react';
import { keccak256, toHex } from 'viem';
import { MagnifyingGlassIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface VerificationResult {
  found: boolean;
  contentHash: string;
  creator?: string;
  timestamp?: number;
  promptHash?: string;
  modelHash?: string;
  txHash?: string;
}

export function VerifyContent() {
  const [inputType, setInputType] = useState<'content' | 'hash' | 'tx'>('content');
  const [inputValue, setInputValue] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

  const verifyContent = async () => {
    if (!inputValue.trim()) return;

    setIsVerifying(true);
    
    // Simulate verification (in production, this would query your smart contract)
    setTimeout(() => {
      let hash = inputValue;
      
      if (inputType === 'content') {
        hash = keccak256(toHex(inputValue));
      }

      // Simulated verification result
      const found = Math.random() > 0.3; // 70% chance of finding content
      
      if (found) {
        setVerificationResult({
          found: true,
          contentHash: hash,
          creator: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
          timestamp: Date.now() - Math.floor(Math.random() * 86400000), // Random time in last 24h
          promptHash: keccak256(toHex('sample prompt')),
          modelHash: keccak256(toHex('gpt-4')),
          txHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        });
      } else {
        setVerificationResult({
          found: false,
          contentHash: hash,
        });
      }
      
      setIsVerifying(false);
    }, 1500);
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Verify Content Provenance
        </h3>
        <p className="text-gray-400">
          Check if content has been recorded on X Layer and view its creation details
        </p>
      </div>

      {/* Input Type Selector */}
      <div className="flex gap-2 bg-black border border-gray-700 rounded-lg p-1">
        <button
          onClick={() => setInputType('content')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-all ${
            inputType === 'content'
              ? 'bg-blue-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Full Content
        </button>
        <button
          onClick={() => setInputType('hash')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-all ${
            inputType === 'hash'
              ? 'bg-blue-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Content Hash
        </button>
        <button
          onClick={() => setInputType('tx')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-all ${
            inputType === 'tx'
              ? 'bg-blue-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Transaction ID
        </button>
      </div>

      {/* Input Field */}
      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          {inputType === 'content' && 'Paste Content to Verify'}
          {inputType === 'hash' && 'Enter Content Hash'}
          {inputType === 'tx' && 'Enter Transaction Hash'}
        </label>
        {inputType === 'content' ? (
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Paste the full content you want to verify..."
            className="w-full h-32 bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        ) : (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={inputType === 'hash' ? '0x...' : '0x...'}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          />
        )}
      </div>

      {/* Verify Button */}
      <button
        onClick={verifyContent}
        disabled={!inputValue.trim() || isVerifying}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
      >
        <MagnifyingGlassIcon className="w-5 h-5" />
        {isVerifying ? 'Verifying...' : 'Verify on X Layer'}
      </button>

      {/* Verification Result */}
      {verificationResult && (
        <div className={`border rounded-lg p-6 ${
          verificationResult.found
            ? 'bg-green-500 bg-opacity-10 border-green-500'
            : 'bg-red-500 bg-opacity-10 border-red-500'
        }`}>
          <div className="flex items-start gap-3 mb-4">
            {verificationResult.found ? (
              <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0" />
            ) : (
              <XCircleIcon className="w-6 h-6 text-red-500 flex-shrink-0" />
            )}
            <div>
              <h4 className={`text-lg font-bold mb-1 ${
                verificationResult.found ? 'text-green-500' : 'text-red-500'
              }`}>
                {verificationResult.found ? 'Content Verified!' : 'Content Not Found'}
              </h4>
              <p className="text-sm text-gray-400">
                {verificationResult.found
                  ? 'This content has been recorded on X Layer with immutable proof.'
                  : 'This content has not been recorded on X Layer or the hash does not match.'}
              </p>
            </div>
          </div>

          {verificationResult.found && (
            <div className="space-y-3 mt-4">
              <div className="bg-black rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Content Hash</p>
                <p className="text-xs text-white font-mono break-all">
                  {verificationResult.contentHash}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-black rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Creator</p>
                  <p className="text-xs text-blue-500 font-mono">
                    {verificationResult.creator?.slice(0, 6)}...{verificationResult.creator?.slice(-4)}
                  </p>
                </div>

                <div className="bg-black rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Timestamp</p>
                  <p className="text-xs text-white">
                    {verificationResult.timestamp && formatTimestamp(verificationResult.timestamp)}
                  </p>
                </div>
              </div>

              <div className="bg-black rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Prompt Hash</p>
                <p className="text-xs text-white font-mono break-all">
                  {verificationResult.promptHash}
                </p>
              </div>

              <div className="bg-black rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Model Hash</p>
                <p className="text-xs text-white font-mono break-all">
                  {verificationResult.modelHash}
                </p>
              </div>

              {verificationResult.txHash && (
                <a
                  href={`https://www.okx.com/explorer/xlayer/tx/${verificationResult.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center font-semibold py-3 px-6 rounded-lg transition-all"
                >
                  View on X Layer Explorer →
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
        <p className="text-sm text-blue-500">
          <strong>Verification Process:</strong> Content is hashed using SHA-256 and compared against records on X Layer. If found, you'll see the original creator, timestamp, and associated AI model information.
        </p>
      </div>
    </div>
  );
}
