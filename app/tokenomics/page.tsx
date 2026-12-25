'use client';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

import { useState } from 'react';

export default function Tokenomics() {
  const [copied, setCopied] = useState(false);

  const allocation = [
    { category: 'Community & Ecosystem', percent: 17.76, tokens: '177,595,960', vesting: '56.31% at TGE, linear over 48 months', tge: '100,000,000', cliff: '0 months', color: 'bg-blue-500' },
    { category: 'Platform Rewards & Staking', percent: 20, tokens: '200,000,000', vesting: '0% at TGE, monthly unlock over 36 months post-TGE', tge: '0', cliff: '0 months', color: 'bg-purple-500' },
    { category: 'Angel Round', percent: 24.04, tokens: '240,404,040', vesting: '0% at TGE, 6-month cliff, linear over 18 months', tge: '0', cliff: '6 months', color: 'bg-orange-500' },
    { category: 'Treasury & Reserve', percent: 10, tokens: '100,000,000', vesting: '0% at TGE, 24-month lock, then DAO-controlled linear release over 24 months', tge: '0', cliff: '24 months', color: 'bg-amber-500' },
    { category: 'Presale', percent: 1.2, tokens: '12,000,000', vesting: '0% at TGE, 6-month cliff, linear over 18 months', tge: '0', cliff: '6 months', color: 'bg-red-500' },
    { category: 'Team & Founders', percent: 12, tokens: '120,000,000', vesting: '0% at TGE, 12-month cliff, linear over 36 months', tge: '0', cliff: '12 months', color: 'bg-gray-700' },
    { category: 'Liquidity', percent: 10, tokens: '100,000,000', vesting: '100% at TGE for DEX/CEX liquidity', tge: '100,000,000', cliff: '0 months', color: 'bg-cyan-500' },
    { category: 'Advisors & Partners', percent: 5, tokens: '50,000,000', vesting: '0% at TGE, 6-month cliff, linear over 24 months', tge: '0', cliff: '6 months', color: 'bg-pink-500' },
  ];


  const vestingDetail = [
    { category: 'Liquidity', alloc: '100,000,000', allocPct: '10%', tgeOfCat: '100%', tgeSupply: '10%', cliff: 'None', vesting: '100% at TGE (DEX/CEX liquidity)', full: 'TGE' },
    { category: 'Community & Ecosystem', alloc: '177,595,960', allocPct: '17.76%', tgeOfCat: '56.31%', tgeSupply: '10%', cliff: 'None', vesting: '56.31% at TGE, remainder linear over 48 months', full: 'Month 48' },
    { category: 'Angel Round', alloc: '240,404,040', allocPct: '24.04%', tgeOfCat: '0%', tgeSupply: '0%', cliff: '6 months', vesting: 'Linear over 18 months (months 7-24)', full: 'Month 24' },
    { category: 'Presale', alloc: '12,000,000', allocPct: '1.20%', tgeOfCat: '0%', tgeSupply: '0%', cliff: '6 months', vesting: 'Linear over 18 months (months 7-24)', full: 'Month 24' },
    { category: 'Team & Founders', alloc: '120,000,000', allocPct: '12%', tgeOfCat: '0%', tgeSupply: '0%', cliff: '12 months', vesting: 'Linear over 36 months (months 13-48)', full: 'Month 48' },
    { category: 'Advisors & Partners', alloc: '50,000,000', allocPct: '5%', tgeOfCat: '0%', tgeSupply: '0%', cliff: '6 months', vesting: 'Linear over 24 months (months 7-30)', full: 'Month 30' },
    { category: 'Platform Rewards & Staking', alloc: '200,000,000', allocPct: '20%', tgeOfCat: '0%', tgeSupply: '0%', cliff: 'None', vesting: 'Monthly over 36 months (months 1-36)', full: 'Month 36' },
    { category: 'Treasury & Reserve', alloc: '100,000,000', allocPct: '10%', tgeOfCat: '0%', tgeSupply: '0%', cliff: '24 months', vesting: 'DAO-controlled, linear over 24 months (months 25-48)', full: 'Month 48' },
  ];
  const unlockMilestones = ['TGE', 'Month 6', 'Month 12', 'Month 18', 'Month 24', 'Month 30', 'Month 36'];
  const unlockTimeline = [
    { category: 'Liquidity', values: ['10.00%', '10.00%', '10.00%', '10.00%', '10.00%', '10.00%', '10.00%'] },
    { category: 'Community & Ecosystem', values: ['10.00%', '10.97%', '11.94%', '12.91%', '13.88%', '14.85%', '15.82%'] },
    { category: 'Angel Round', values: ['0.00%', '0.00%', '8.01%', '16.03%', '24.04%', '24.04%', '24.04%'] },
    { category: 'Presale', values: ['0.00%', '0.00%', '0.40%', '0.80%', '1.20%', '1.20%', '1.20%'] },
    { category: 'Team & Founders', values: ['0.00%', '0.00%', '0.00%', '2.00%', '4.00%', '6.00%', '8.00%'] },
    { category: 'Advisors & Partners', values: ['0.00%', '0.00%', '1.25%', '2.50%', '3.75%', '5.00%', '5.00%'] },
    { category: 'Platform Rewards & Staking', values: ['0.00%', '3.33%', '6.67%', '10.00%', '13.33%', '16.67%', '20.00%'] },
    { category: 'Treasury & Reserve', values: ['0.00%', '0.00%', '0.00%', '0.00%', '0.00%', '2.50%', '5.00%'] },
  ];
  const circulating = [20.00, 24.30, 38.27, 54.24, 70.20, 80.26, 89.06];

  const utilities = [
    { icon: '🔐', title: 'Blockchain Deployment Fee', desc: 'Pay $0.20 in ETH/BNB/MATIC or just $0.10 worth of UHR to deploy any document to the blockchain. UHR holders get 50% discount on all deployment fees.' },
    { icon: '📄', title: 'Document Identity', desc: 'Every document verified on UHRATE receives a full NFT certificate with permanent on-chain identity. UHR makes this cheaper and faster.' },
    { icon: '🔐', title: 'Staking & Earning', desc: 'Stake BNB, USDT, or UHR to earn UHR rewards. Flexible (10% APY), 30-day (15% APY), or 90-day (20% APY) pools.' },
    { icon: '🗳️', title: 'Governance Voting', desc: 'UHR holders vote on platform proposals, treasury spending, new features, and supported blockchains.' },
    { icon: '🔥', title: 'Fee Burn', desc: '10% of all UHR collected as platform fees is permanently burned, reducing supply over time.' },
    { icon: '📈', title: 'Buyback & Burn', desc: '20% of platform revenue (USDT/BNB) is used quarterly to buy UHR from the market and burn it.' },
  ];

  const staking = [
    { pool: 'Flexible', lock: 'No lock', apy: '10%', color: 'border-blue-200 bg-blue-50' },
    { pool: 'Standard', lock: '30 days', apy: '15%', color: 'border-purple-200 bg-purple-50' },
    { pool: 'Premium', lock: '90 days', apy: '20%', color: 'border-amber-200 bg-amber-50' },
  ];

  const phases = [
    { phase: '01', title: 'Token Launch', desc: 'UHR token deployed on BNB Smart Chain. Smart contracts verified on BSCScan. Tokenomics published.', active: true, date: 'Q3 2026' },
    { phase: '02', title: 'Angel Round', desc: 'Angel Round closed at $0.0099/UHR. $2,380,000 raised. Lead investor: Harfinance.', active: true, date: 'Sep 2026' },
    { phase: '03', title: 'Presale — COMPLETED', desc: 'Public presale at $0.01/UHR. 12,000,000 UHR sold, $120,000 raised. Smart contract on BNB Chain. 1,030+ files sealed on platform.', active: true, date: 'Sep 2026' },
    { phase: '04', title: 'CEX Listing', desc: 'Listing on Bitget and Gate.com at $0.02/UHR. PancakeSwap DEX liquidity provision. CoinGecko and CoinMarketCap submissions.', active: false, date: 'Q4 2026' },
    { phase: '05', title: 'Mobile App Launch', desc: 'Android app on Google Play Store. iOS app development begins. In-app file sealing and verification.', active: false, date: 'Q4 2026' },
    { phase: '06', title: 'Staking Launch', desc: 'Deploy staking platform. Flexible 10% APY, 30-day 15% APY, 90-day 20% APY. Begin fee burn mechanism.', active: false, date: 'Q1 2027' },
    { phase: '07', title: 'Enterprise API', desc: 'Launch tiered enterprise API plans. Bulk document verification. White-label integration for businesses.', active: false, date: 'Q1 2027' },
    { phase: '08', title: 'DAO Launch', desc: 'Transfer treasury to DAO smart contract. Enable full community governance. Quarterly buyback and burn begins.', active: false, date: 'Q2 2027' },
  ];

  const copyAddress = () => {
    navigator.clipboard.writeText('0xFD8723F83F5A441EdB231F2ef1f89113B481E447');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button onClick={() => window.location.href = '/'} className="flex items-center gap-3 bg-transparent border-0 cursor-pointer p-0">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">UH</span>
            </div>
            <span className="font-bold text-gray-900">UHRATE</span>
          </button>
          <div className="flex items-center gap-3">
            <button onClick={() => window.location.href = '/presale'} className="text-sm text-red-600 font-semibold hover:text-red-700 bg-transparent border-0 cursor-pointer">
              🔥 Join Presale
            </button>
            <button onClick={() => window.location.href = '/swap'} className="text-sm text-gray-600 hover:text-gray-900 bg-transparent border-0 cursor-pointer">Buy UHR</button>
            <button onClick={() => window.location.href = '/whitepaper'} className="text-sm text-gray-600 hover:text-gray-900 bg-transparent border-0 cursor-pointer">Whitepaper</button>
            <button onClick={() => window.location.href = '/register'} className="px-4 py-2 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">Get Started</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Live on BNB Smart Chain
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold mb-6">UHR Tokenomics</h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            The UHRATE Token (UHR) powers the decentralized authenticity network — combining utility, governance, and staking in one token.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
            {[
              { label: 'Token Name', value: 'UHRATE' },
              { label: 'Ticker', value: 'UHR' },
              { label: 'Total Supply', value: '1 Billion' },
              { label: 'Network', value: 'BNB Chain' },
            ].map(item => (
              <div key={item.label} className="bg-white/10 rounded-xl p-4">
                <p className="text-gray-400 text-xs mb-1">{item.label}</p>
                <p className="font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              onClick={() => window.location.href = '/presale'}
              className="px-8 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors"
            >
              🔥 Join Presale — $0.01/UHR
            </button>
            <button
              onClick={() => window.location.href = '/swap'}
              className="px-8 py-3 bg-white/10 border border-white/20 text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              Buy UHR — $0.02/UHR
            </button>
          </div>
        </div>
      </section>


      {/* Contract Address */}
      <section className="bg-gray-50 py-8 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-gray-500 mb-2">Contract Address (BEP20)</p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <p className="font-mono text-sm text-gray-900 bg-white border border-gray-200 px-4 py-2 rounded-xl break-all">
              0xFD8723F83F5A441EdB231F2ef1f89113B481E447
            </p>
            <button onClick={copyAddress} className="px-4 py-2 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
            <button onClick={() => window.open('https://bscscan.com/token/0xFD8723F83F5A441EdB231F2ef1f89113B481E447', '_blank')} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              View on BSCScan
            </button>
          </div>
        </div>
      </section>

      {/* Presale Banner */}
      <section className="bg-gradient-to-r from-red-500 to-orange-500 py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left">
            <p className="font-bold text-lg">✅ Presale Completed — $0.01 per UHR</p>
            <p className="text-red-100 text-sm">12,000,000 UHR sold · $120,000 raised · Total funding raised: $2.5M</p>
          </div>
          <button
            onClick={() => window.location.href = '/presale'}
            className="px-8 py-3 bg-white text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors whitespace-nowrap flex-shrink-0"
          >
            Join Presale →
          </button>
        </div>
      </section>

      {/* TGE Summary */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">TGE Circulating Supply</h2>
            <p className="text-gray-500">Initial circulating supply at Token Generation Event</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Liquidity (100% of 10%)', tokens: '100,000,000', pct: '10.0%', color: 'bg-cyan-500' },
              { label: 'Community (56.31% of 17.76%)', tokens: '100,000,000', pct: '10.0%', color: 'bg-blue-500' },
              { label: 'All Others incl. Team & Treasury (0% at TGE)', tokens: '0', pct: '0%', color: 'bg-gray-300' },
            ].map(item => (
              <div key={item.label} className="bg-white border border-gray-200 rounded-2xl p-5 text-center">
                <div className={"w-3 h-3 rounded-full mx-auto mb-3 " + item.color} />
                <p className="text-xl font-black text-gray-900">{item.tokens}</p>
                <p className="text-sm font-bold text-gray-500">{item.pct} of supply</p>
                <p className="text-xs text-gray-400 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="bg-black text-white rounded-2xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Total TGE Circulating Supply</p>
            <p className="text-4xl font-black text-yellow-400">200,000,000 UHR</p>
            <p className="text-2xl font-bold text-white mt-1">20% of Total Supply</p>
            <p className="text-gray-400 text-sm mt-3">Angel Round, Presale, Team, Advisors, Treasury, and Platform Rewards are all locked at TGE</p>
          </div>

          {/* Investment Rounds */}
          <div className="mt-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Investment Rounds</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { round: 'Angel Round', price: '$0.0099', fdv: '$9.9M', raised: '$2,380,000', investor: 'Harfinance', status: 'CLOSED', color: 'bg-orange-500' },
                { round: 'Presale', price: '$0.01', fdv: '$10M', raised: '$120,000', investor: 'Public', status: 'CLOSED', color: 'bg-red-500' },
                { round: 'CEX Listing', price: '$0.02', fdv: '$20M', raised: 'N/A', investor: 'CEX', status: 'Q4 2026', color: 'bg-green-500' },
              ].map(r => (
                <div key={r.round} className="bg-white border border-gray-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-bold text-gray-900">{r.round}</p>
                    <span className={"px-2 py-0.5 text-white text-xs font-bold rounded-full " + r.color}>{r.status}</span>
                  </div>
                  <p className="text-3xl font-black text-gray-900 mb-3">{r.price}<span className="text-sm font-normal text-gray-500">/UHR</span></p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">FDV</span><span className="font-semibold">{r.fdv}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Raised</span><span className="font-semibold">{r.raised}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Investor</span><span className="font-semibold">{r.investor}</span></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-4">Angel Round ROI: 2.02x at listing | Presale ROI: 2.00x at listing</p>
            <p className="text-center text-base font-bold text-gray-900 mt-2">Total raised: $2,500,000 (Angel Round $2,380,000 + Presale $120,000)</p>
          </div>
        </div>
      </section>

      {/* 3-Year Vesting & Cliff Schedule */}
      <section className="py-16 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Vesting &amp; Cliff Schedule</h2>
            <p className="text-gray-500">Detailed unlock schedule for every allocation, with each section&apos;s share of the 20% TGE supply</p>
          </div>

          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead className="bg-black text-white">
                <tr>
                  <th className="text-left p-3">Category</th>
                  <th className="text-right p-3">Allocation</th>
                  <th className="text-right p-3">TGE unlock (% of category)</th>
                  <th className="text-right p-3">% of total supply at TGE</th>
                  <th className="text-left p-3">Cliff</th>
                  <th className="text-left p-3">Vesting</th>
                  <th className="text-left p-3">Fully unlocked</th>
                </tr>
              </thead>
              <tbody>
                {vestingDetail.map((r, i) => (
                  <tr key={r.category} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-3 font-semibold text-gray-900">{r.category}</td>
                    <td className="p-3 text-right">{r.alloc} <span className="text-gray-400">({r.allocPct})</span></td>
                    <td className="p-3 text-right">{r.tgeOfCat}</td>
                    <td className="p-3 text-right font-bold">{r.tgeSupply}</td>
                    <td className="p-3">{r.cliff}</td>
                    <td className="p-3">{r.vesting}</td>
                    <td className="p-3">{r.full}</td>
                  </tr>
                ))}
                <tr className="bg-yellow-50 font-bold">
                  <td className="p-3">TGE total</td>
                  <td className="p-3 text-right">1,000,000,000</td>
                  <td className="p-3 text-right"></td>
                  <td className="p-3 text-right">20% (Liquidity 10% + Community 10%)</td>
                  <td className="p-3" colSpan={3}>Team &amp; Founders and Treasury &amp; Reserve: 0% at TGE</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-14 mb-6 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">3-Year Unlock Timeline</h3>
            <p className="text-gray-500">Cumulative unlocked tokens, as % of total supply, by month after TGE</p>
          </div>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead className="bg-black text-white">
                <tr>
                  <th className="text-left p-3">Category</th>
                  {unlockMilestones.map(m => <th key={m} className="text-right p-3">{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {unlockTimeline.map((r, i) => (
                  <tr key={r.category} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-3 font-semibold text-gray-900">{r.category}</td>
                    {r.values.map((v, j) => <td key={j} className="p-3 text-right">{v}</td>)}
                  </tr>
                ))}
                <tr className="bg-yellow-50 font-bold">
                  <td className="p-3">Circulating supply</td>
                  {circulating.map((v, j) => <td key={j} className="p-3 text-right">{v.toFixed(2)}%</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3">
            {circulating.map((v, j) => (
              <div key={j} className="flex items-center gap-3 text-sm">
                <span className="w-20 text-gray-500 shrink-0">{unlockMilestones[j]}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden"><div className="bg-yellow-400 h-4 rounded-full" style={{ width: v + '%' }} /></div>
                <span className="w-16 text-right font-bold">{v.toFixed(1)}%</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-6 text-center">Treasury &amp; Reserve follows a 24-month lock and is then released through DAO governance; the schedule above models a linear release over months 25-48. Remaining tokens unlock by month 48.</p>
        </div>
      </section>

      {/* Token Allocation */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Token Allocation</h2>
            <p className="text-gray-500">1,000,000,000 UHR total supply — fixed, no minting ever</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              {allocation.map(item => (
                <div key={item.category} className={"bg-white border rounded-xl p-4 " + (item.category === 'Presale' ? 'border-red-300 bg-red-50' : item.category === 'Angel Round' ? 'border-orange-300 bg-orange-50' : 'border-gray-200')}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={"w-3 h-3 rounded-full " + item.color} />
                      <p className="font-medium text-gray-900 text-sm">{item.category}</p>
                      {item.category === 'Presale' && (
                        <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-bold">LIVE</span>
                      )}
                    </div>
                    <span className="font-bold text-gray-900">{item.percent}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                    <div className={"h-full rounded-full " + item.color} style={{ width: item.percent + '%' }} />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{item.tokens} UHR</span>
                    <span>{item.vesting}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-black rounded-2xl p-8 text-white sticky top-24">
              <h3 className="font-bold text-xl mb-6">Distribution Summary</h3>
              <div className="space-y-4">
                {allocation.map(item => (
                  <div key={item.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={"w-2 h-2 rounded-full " + item.color} />
                      <span className="text-gray-300 text-sm">{item.category}</span>
                    </div>
                    <span className="font-bold">{item.percent}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex justify-between mb-4">
                  <span className="text-gray-400">Total</span>
                  <span className="font-bold">100% — 1,000,000,000 UHR</span>
                </div>
                <button
                  onClick={() => window.location.href = '/presale'}
                  className="w-full py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors"
                >
                  🔥 Join Presale — $0.01/UHR
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Utility & Governance */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Utility & Governance</h2>
            <p className="text-gray-500">UHR is both a utility token and a governance token</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {utilities.map(item => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Comparison */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Deployment Fee — Hold UHR, Pay Less</h2>
            <p className="text-gray-500">Every document deployed to blockchain requires a small platform fee</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border-2 border-gray-200 rounded-2xl p-8 text-center">
              <p className="text-gray-500 text-sm mb-2">Pay with ETH / BNB / MATIC</p>
              <p className="text-5xl font-black text-gray-900 mb-2">$0.20</p>
              <p className="text-gray-400 text-sm">per document deployment</p>
              <div className="mt-6 space-y-2 text-left">
                {['Full NFT certificate', 'On-chain hash record', 'IPFS metadata storage', 'Multi-chain support'].map(f => (
                  <p key={f} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-green-500">✓</span> {f}
                  </p>
                ))}
              </div>
            </div>
            <div className="border-2 border-black rounded-2xl p-8 text-center relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 bg-black text-white text-xs font-bold rounded-full">50% OFF</div>
              <p className="text-gray-500 text-sm mb-2">Pay with UHR Token</p>
              <p className="text-5xl font-black text-black mb-2">$0.10</p>
              <p className="text-gray-400 text-sm">worth of UHR tokens</p>
              <div className="mt-6 space-y-2 text-left">
                {['Full NFT certificate', 'On-chain hash record', 'IPFS metadata storage', 'Multi-chain support', '50% cheaper than ETH/BNB'].map(f => (
                  <p key={f} className="text-sm text-gray-900 flex items-center gap-2 font-medium">
                    <span className="text-green-500">✓</span> {f}
                  </p>
                ))}
              </div>
              <button onClick={() => window.location.href = '/presale'} className="mt-6 w-full py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors">
                Get UHR Tokens →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Staking */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Staking Pools</h2>
            <p className="text-gray-500">Stake BNB, USDT, or UHR to earn UHR rewards</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {staking.map(item => (
              <div key={item.pool} className={"border-2 rounded-2xl p-6 text-center " + item.color}>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{item.pool}</h3>
                <p className="text-gray-500 text-sm mb-4">{item.lock}</p>
                <p className="text-4xl font-bold text-gray-900 mb-1">{item.apy}</p>
                <p className="text-gray-500 text-sm">Annual APY</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
            <p className="text-gray-700 font-medium mb-1">Accepted staking assets</p>
            <p className="text-gray-500 text-sm">BNB · USDT (BEP20) · UHR</p>
            <p className="text-gray-400 text-xs mt-2">All rewards paid in UHR tokens</p>
          </div>
        </div>
      </section>

      {/* Deflationary */}
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Deflationary by Design</h2>
          <p className="text-gray-400 mb-12">Multiple mechanisms reduce UHR supply over time</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: '🔥', title: '10% Fee Burn', desc: 'Ten percent of all UHR platform fees burned permanently' },
              { icon: '📉', title: 'Buyback & Burn', desc: '20% of USDT/BNB revenue used quarterly to buy and burn UHR' },
              { icon: '⚡', title: 'Slash Burn', desc: 'Fraudulent badge stakes are burned not redistributed' },
            ].map(item => (
              <div key={item.title} className="bg-white/10 rounded-2xl p-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Token Launch Roadmap</h2>
            <p className="text-gray-500">From token deployment to full DAO governance</p>
          </div>
          <div className="space-y-4">
            {phases.map((item, i) => (
              <div key={item.phase} className={"flex gap-4 p-5 rounded-2xl border " + (item.active ? 'bg-black text-white border-black' : 'bg-white border-gray-200')}>
                <span className={"text-2xl font-bold font-mono flex-shrink-0 " + (item.active ? 'text-gray-400' : 'text-gray-300')}>
                  {item.phase}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className={"font-semibold " + (item.active ? 'text-white' : 'text-gray-900')}>{item.title}</h3>
                    {item.active && <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full font-medium">Active</span>}
                    <span className={"text-xs px-2 py-0.5 rounded-full " + (item.active ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-500')}>{item.date}</span>
                  </div>
                  <p className={"text-sm " + (item.active ? 'text-gray-400' : 'text-gray-500')}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join the UHRATE Ecosystem</h2>
          <p className="text-gray-500 mb-8">Start using the platform today and participate in the UHR presale.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={() => window.location.href = '/presale'} className="px-8 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors">
              🔥 Join Presale
            </button>
            <button onClick={() => window.location.href = '/swap'} className="px-8 py-3 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
              Buy UHR
            </button>
            <button onClick={() => window.location.href = '/register'} className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">
              Create Account
            </button>
            <button onClick={() => window.open('https://bscscan.com/token/0xFD8723F83F5A441EdB231F2ef1f89113B481E447', '_blank')} className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">
              View on BSCScan
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}