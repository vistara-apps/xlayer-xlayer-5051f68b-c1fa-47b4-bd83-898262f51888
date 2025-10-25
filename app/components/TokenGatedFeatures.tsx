'use client';

import { useState } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { KeyIcon, SparklesIcon, RocketLaunchIcon, CpuChipIcon } from '@heroicons/react/24/outline';

interface Feature {
  id: string;
  name: string;
  description: string;
  tier: number;
  icon: any;
  benefits: string[];
}

const features: Feature[] = [
  {
    id: 'advanced-models',
    name: 'Advanced AI Models',
    description: 'Access to GPT-4, Claude 3, and other premium AI models',
    tier: 1,
    icon: CpuChipIcon,
    benefits: [
      'GPT-4 Turbo access',
      'Claude 3 Opus',
      'Specialized domain models',
      'Higher token limits',
    ],
  },
  {
    id: 'bulk-generation',
    name: 'Bulk Generation',
    description: 'Generate multiple pieces of content simultaneously',
    tier: 2,
    icon: RocketLaunchIcon,
    benefits: [
      'Generate up to 100 items at once',
      'Batch processing',
      'CSV import/export',
      'Priority queue',
    ],
  },
  {
    id: 'api-access',
    name: 'API Access',
    description: 'Programmatic access to X-Scribe AI services',
    tier: 3,
    icon: SparklesIcon,
    benefits: [
      'RESTful API endpoints',
      'Webhook integrations',
      'Custom rate limits',
      'Dedicated support',
    ],
  },
];

export function TokenGatedFeatures() {
  const { address } = useAccount();
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [ownedNFTs, setOwnedNFTs] = useState<number[]>([1]); // Simulated owned NFTs

  const hasAccess = (tier: number) => {
    return ownedNFTs.some(owned => owned >= tier);
  };

  const mintNFT = async (tier: number) => {
    // Simulate NFT minting
    console.log('Minting NFT for tier:', tier);
    setOwnedNFTs([...ownedNFTs, tier]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Premium Features
        </h3>
        <p className="text-gray-400">
          Unlock advanced AI capabilities through NFT ownership on X Layer
        </p>
      </div>

      {/* Current Access */}
      <div className="bg-black border border-gray-700 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <KeyIcon className="w-6 h-6 text-blue-500" />
          <h4 className="text-lg font-bold text-white">Your Access Level</h4>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm text-gray-400 mb-2">Owned Feature NFTs</p>
            <div className="flex gap-2">
              {ownedNFTs.length > 0 ? (
                ownedNFTs.map((tier, index) => (
                  <span
                    key={index}
                    className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    Tier {tier}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-500">No NFTs owned</span>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400 mb-1">Highest Tier</p>
            <p className="text-2xl font-bold text-blue-500">
              {ownedNFTs.length > 0 ? Math.max(...ownedNFTs) : 0}
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          const hasFeatureAccess = hasAccess(feature.tier);

          return (
            <div
              key={feature.id}
              className={`border rounded-lg p-6 transition-all ${
                hasFeatureAccess
                  ? 'bg-green-500 bg-opacity-10 border-green-500'
                  : 'bg-gray-900 border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    hasFeatureAccess ? 'bg-green-500' : 'bg-gray-700'
                  }`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold text-white">
                        {feature.name}
                      </h4>
                      <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded">
                        Tier {feature.tier}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
                
                {hasFeatureAccess && (
                  <span className="text-xs text-green-500 bg-green-500 bg-opacity-10 px-3 py-1 rounded-full font-semibold">
                    Unlocked
                  </span>
                )}
              </div>

              {/* Benefits */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-white mb-2">Benefits:</p>
                <ul className="space-y-1">
                  {feature.benefits.map((benefit, index) => (
                    <li key={index} className="text-sm text-gray-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              {!hasFeatureAccess ? (
                <button
                  onClick={() => mintNFT(feature.tier)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                >
                  Mint Tier {feature.tier} NFT - 0.1 OKB
                </button>
              ) : (
                <button
                  className="w-full bg-green-500 text-white font-semibold py-3 px-6 rounded-lg cursor-default"
                  disabled
                >
                  Feature Unlocked
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
        <p className="text-sm text-blue-500">
          <strong>How it works:</strong> Purchase feature NFTs on X Layer to unlock premium capabilities. Higher tier NFTs grant access to all lower tier features. NFTs are tradeable and can be sold on secondary markets.
        </p>
      </div>

      {/* Pricing Table */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h4 className="text-lg font-bold text-white mb-4">NFT Pricing</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-700">
            <span className="text-sm text-gray-400">Tier 1 NFT</span>
            <span className="text-sm font-semibold text-white">0.1 OKB</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-700">
            <span className="text-sm text-gray-400">Tier 2 NFT</span>
            <span className="text-sm font-semibold text-white">0.25 OKB</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-400">Tier 3 NFT</span>
            <span className="text-sm font-semibold text-white">0.5 OKB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
