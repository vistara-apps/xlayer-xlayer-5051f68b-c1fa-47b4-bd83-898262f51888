'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, keccak256, toHex } from 'viem';
import { SparklesIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

export function GenerateContent() {
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [contentHash, setContentHash] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState('0.001');
  const { address } = useAccount();
  const { writeContract, data: hash, isPending, isError, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handlePromptChange = (value: string) => {
    setPrompt(value);
    // Simulate dynamic pricing based on prompt length
    const wordCount = value.trim().split(/\s+/).length;
    const cost = Math.max(0.001, wordCount * 0.0001).toFixed(4);
    setEstimatedCost(cost);
  };

  const generateContent = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    // Simulate AI content generation (in production, this would call your AI API)
    setTimeout(() => {
      const content = `Generated AI content based on prompt: "${prompt}"\n\nThis is a simulated AI-generated response. In production, this would be replaced with actual AI model output from services like OpenAI, Anthropic, or custom models.\n\nKey points:\n- Content is generated based on your specific prompt\n- Each generation is unique and timestamped\n- The content hash will be stored on X Layer for provenance\n- You maintain full ownership and rights to this content`;
      
      setGeneratedContent(content);
      const hash = keccak256(toHex(content));
      setContentHash(hash);
      setIsGenerating(false);
    }, 2000);
  };

  const proveContent = async () => {
    if (!contentHash || !address) return;

    // In production, this would interact with your smart contract
    // For now, we'll simulate a transaction
    try {
      // Simulated contract interaction
      console.log('Proving content on X Layer:', {
        contentHash,
        promptHash: keccak256(toHex(prompt)),
        creator: address,
        timestamp: Date.now(),
      });

      // This would be replaced with actual contract write
      // writeContract({
      //   address: 'YOUR_CONTRACT_ADDRESS',
      //   abi: YOUR_CONTRACT_ABI,
      //   functionName: 'recordContent',
      //   args: [contentHash, keccak256(toHex(prompt))],
      //   value: parseEther(estimatedCost),
      // });
    } catch (err) {
      console.error('Error proving content:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Generate & Prove AI Content
        </h3>
        <p className="text-gray-400">
          Create AI-generated content and record immutable proof on X Layer
        </p>
      </div>

      {/* Prompt Input */}
      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Enter Your Prompt
        </label>
        <textarea
          value={prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          placeholder="Describe what you want the AI to generate..."
          className="w-full h-32 bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-gray-400">
            {prompt.trim().split(/\s+/).filter(Boolean).length} words
          </p>
          <p className="text-sm text-blue-500 font-semibold">
            Estimated cost: {estimatedCost} OKB
          </p>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateContent}
        disabled={!prompt.trim() || isGenerating}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
      >
        <SparklesIcon className="w-5 h-5" />
        {isGenerating ? 'Generating...' : 'Generate Content'}
      </button>

      {/* Generated Content */}
      {generatedContent && (
        <div className="bg-black border border-gray-700 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-white">Generated Content</h4>
            <span className="text-xs text-green-500 bg-green-500 bg-opacity-10 px-3 py-1 rounded-full">
              Ready to Prove
            </span>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4">
            <p className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">
              {generatedContent}
            </p>
          </div>

          <div className="bg-gray-900 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-1">Content Hash (SHA-256)</p>
            <p className="text-xs text-blue-500 font-mono break-all">
              {contentHash}
            </p>
          </div>

          {/* Prove Button */}
          <button
            onClick={proveContent}
            disabled={isPending || isConfirming}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <CheckCircleIcon className="w-5 h-5" />
            {isPending || isConfirming ? 'Recording on X Layer...' : 'Prove on X Layer'}
          </button>

          {/* Transaction Status */}
          {isSuccess && (
            <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-green-500 mb-1">
                    Content Proven Successfully!
                  </p>
                  <p className="text-xs text-gray-400 mb-2">
                    Your content has been recorded on X Layer with immutable proof.
                  </p>
                  {hash && (
                    <a
                      href={`https://www.okx.com/explorer/xlayer/tx/${hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:text-blue-400 underline"
                    >
                      View on Explorer →
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {isError && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <XCircleIcon className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-500 mb-1">
                    Transaction Failed
                  </p>
                  <p className="text-xs text-gray-400">
                    {error?.message || 'An error occurred while recording content'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
        <p className="text-sm text-blue-500">
          <strong>How it works:</strong> Enter your prompt, generate AI content, and record the content hash on X Layer. This creates an immutable, timestamped proof of creation that can be verified by anyone.
        </p>
      </div>
    </div>
  );
}
