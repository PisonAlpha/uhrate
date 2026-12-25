'use client';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

import { useState } from 'react';
import UnlockExplorer from './UnlockExplorer';
import { CATEGORIES, TOTAL_SUPPLY, Cat } from '../../lib/tokenomicsData';

export default function Tokenomics() {
  const [copied, setCopied] = useState(false);

  const MILESTONES = [0, 6, 12, 18, 24, 30, 36, 42, 48];
  const cumTo = (c: Cat, m: number) => c.monthly.slice(0, m + 1).reduce((a, b) => a + b, 0);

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

      {/* Key figures */}
      <section className="py-10 px-4 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { v: '1B', l: 'Total supply', s: 'Fixed, no minting' },
            { v: '200M', l: 'Released at TGE', s: '20% of supply' },
            { v: '$20M', l: 'Initial FDV', s: '$0.02 target listing price' },
            { v: '$2.5M', l: 'Raised', s: 'Angel $2.38M + Presale $0.12M' },
          ].map(t => (
            <div key={t.l} className="border border-gray-200 rounded-2xl p-5 bg-gray-50">
              <p className="text-3xl font-black text-gray-900">{t.v}</p>
              <p className="text-sm font-semibold text-gray-700 mt-1">{t.l}</p>
              <p className="text-xs text-gray-500">{t.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 Allocation */}
      <section className="py-16 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-widest text-gray-500">01 · ALLOCATION</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">Where the 1 billion UHR go</h2>
            <p className="text-gray-600 max-w-3xl">Eight allocations share a fixed supply. Platform rewards, community and liquidity together hold 47.76%. Investors (Angel Round and Presale) hold 25.24%. Team, Advisors and Treasury hold 27% and release nothing at TGE.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              {[...CATEGORIES].sort((a, b) => b.total - a.total).map(item => {
                const pct = item.total / TOTAL_SUPPLY * 100;
                return (
                  <div key={item.name} className="bg-white border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="inline-block w-3 h-3 rounded-full" style={{ background: item.color }} />
                        <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                        {item.tge > 0 ? <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-bold">TGE {(item.tge / TOTAL_SUPPLY * 100).toFixed(2)}%</span> : <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full font-bold">0% at TGE</span>}
                      </div>
                      <span className="font-bold text-gray-900">{pct.toFixed(2).replace(/\.?0+$/, '')}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                      <div className="h-full rounded-full" style={{ width: pct * 4 + '%', maxWidth: '100%', background: item.color }} />
                    </div>
                    <div className="flex justify-between gap-3 text-xs text-gray-600">
                      <span className="whitespace-nowrap">{item.total.toLocaleString('en-US')} UHR</span>
                      <span className="text-right">{item.purpose}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bg-black rounded-2xl p-8 text-white lg:sticky lg:top-24">
              <h3 className="font-bold text-xl mb-6 text-white">Distribution summary</h3>
              <div className="space-y-3">
                {[...CATEGORIES].sort((a, b) => b.total - a.total).map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><span className="inline-block w-2 h-2 rounded-full" style={{ background: item.color }} /><span className="text-gray-300 text-sm">{item.name}</span></div>
                    <span className="font-bold text-white">{(item.total / TOTAL_SUPPLY * 100).toFixed(2).replace(/\.?0+$/, '')}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex justify-between mb-4"><span className="text-gray-400">Total</span><span className="font-bold text-white">100% · 1,000,000,000 UHR</span></div>
                <button onClick={() => window.location.href = '/swap'} className="w-full py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">Buy UHR</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 TGE composition */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">02 · TGE COMPOSITION</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">200,000,000 UHR at TGE, from five allocations</h2>
            <p className="text-gray-600 max-w-3xl">Twenty percent of supply is released at the Token Generation Event. It comes from Liquidity, Community &amp; Ecosystem, Angel Round, Presale and Platform Rewards. The Presale is 100% in circulation because those tokens are already held by buyers. Team &amp; Founders, Advisors &amp; Partners and Treasury &amp; Reserve contribute nothing at TGE.</p>
          </div>
          <div className="flex h-10 rounded-xl overflow-hidden border border-gray-200 mb-6">
            {CATEGORIES.filter(c => c.tge > 0).map(c => (
              <div key={c.name} title={c.name} style={{ width: c.tge / 2000000 + '%', background: c.color }} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {CATEGORIES.filter(c => c.tge > 0).map(c => (
              <div key={c.name} className="bg-white border border-gray-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2"><span className="inline-block w-3 h-3 rounded-full" style={{ background: c.color }} /><p className="font-bold text-gray-900 text-sm">{c.name}</p></div>
                <p className="text-2xl font-black text-gray-900">{c.tge.toLocaleString('en-US')}</p>
                <p className="text-sm font-semibold text-gray-700">{(c.tge / TOTAL_SUPPLY * 100).toFixed(2)}% of total supply</p>
                <p className="text-xs text-gray-500 mt-1">{(c.tge / c.total * 100).toFixed(2).replace(/\.?0+$/, '')}% of this allocation unlocks at TGE</p>
              </div>
            ))}
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-5">
              <p className="font-bold text-gray-900 text-sm mb-2">Locked at TGE: 0%</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Team &amp; Founders: 12-month cliff</li>
                <li>Advisors &amp; Partners: 6-month cliff</li>
                <li>Treasury &amp; Reserve: 24-month lock</li>
              </ul>
            </div>
          </div>
          <div className="bg-black text-white rounded-2xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-1">Total TGE circulating supply</p>
            <p className="text-4xl font-black text-yellow-400">200,000,000 UHR</p>
            <p className="text-xl font-bold text-white mt-1">20% of total supply · $4,000,000 at $0.02</p>
          </div>
        </div>
      </section>

      {/* 03 Valuation and rounds */}
      <section className="py-16 px-4 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">03 · VALUATION &amp; FUNDING</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">$20M initial FDV, $2.5M raised</h2>
            <p className="text-gray-600 max-w-3xl">Fully diluted valuation is the target listing price multiplied by the full supply: $0.02 × 1,000,000,000 = $20,000,000. Market capitalisation counts only circulating tokens, so it starts at $4,000,000 at TGE. There was no public sale: funding came from the Angel Round and the Presale only.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { round: 'Angel Round', price: '$0.0099', fdv: '$9.9M', raised: '$2,380,000', investor: 'Harfinance (lead)', status: 'CLOSED', color: 'bg-orange-500', terms: '10% at TGE · 6-mo cliff · 18-mo linear' },
              { round: 'Presale', price: '$0.01', fdv: '$10M', raised: '$120,000', investor: 'Community', status: 'CLOSED', color: 'bg-red-500', terms: '100% at TGE · tokens already with buyers' },
              { round: 'CEX Listing', price: '$0.02', fdv: '$20M', raised: 'No public sale', investor: 'CEX', status: 'Q4 2026', color: 'bg-green-500', terms: '200M UHR circulating at TGE' },
            ].map(r => (
              <div key={r.round} className="bg-white border border-gray-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3"><p className="font-bold text-gray-900">{r.round}</p><span className={'px-2 py-0.5 text-white text-xs font-bold rounded-full ' + r.color}>{r.status}</span></div>
                <p className="text-3xl font-black text-gray-900 mb-3">{r.price}<span className="text-sm font-normal text-gray-500">/UHR</span></p>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500">FDV</span><span className="font-semibold text-gray-900">{r.fdv}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Raised</span><span className="font-semibold text-gray-900">{r.raised}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Investor</span><span className="font-semibold text-gray-900">{r.investor}</span></div>
                </div>
                <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">{r.terms}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-base font-bold text-gray-900 mt-6">Total raised: $2,500,000 (Angel Round $2,380,000 + Presale $120,000)</p>
        </div>
      </section>

      {/* 04 Vesting terms */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">04 · VESTING TERMS</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">Cliff and release for every allocation</h2>
            <p className="text-gray-600 max-w-3xl">Each allocation unlocks a set share at TGE (month 0). The rest stays locked through its cliff, then releases in equal monthly amounts. A cliff is a waiting period with no unlocks. Linear release means the same number of tokens every month until the allocation is fully unlocked.</p>
          </div>
          <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-black">
                  {['Allocation', 'Tokens', 'TGE tokens', 'TGE % of allocation', 'TGE % of supply', 'Cliff', 'Release after cliff', 'Fully unlocked'].map((h, i) => (
                    <th key={h} className={'p-3 font-semibold text-white whitespace-nowrap ' + (i === 0 || i >= 5 ? 'text-left' : 'text-right')}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((c, i) => (
                  <tr key={c.name} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-3 font-semibold text-gray-900 whitespace-nowrap"><span className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ background: c.color }} />{c.name}</td>
                    <td className="p-3 text-right text-gray-800 whitespace-nowrap">{c.total.toLocaleString('en-US')}</td>
                    <td className="p-3 text-right text-gray-800 whitespace-nowrap">{c.tge.toLocaleString('en-US')}</td>
                    <td className="p-3 text-right text-gray-800">{(c.tge / c.total * 100).toFixed(2).replace(/\.?0+$/, '')}%</td>
                    <td className="p-3 text-right font-bold text-gray-900">{(c.tge / TOTAL_SUPPLY * 100).toFixed(2)}%</td>
                    <td className="p-3 text-gray-800 whitespace-nowrap">{c.cliff ? c.cliff + ' months' : 'None'}</td>
                    <td className="p-3 text-gray-800">{c.months ? 'Monthly, ' + c.months + ' months (M' + c.start + '–M' + c.last + ')' : 'Fully released at TGE'}</td>
                    <td className="p-3 text-gray-800 whitespace-nowrap">{c.last ? 'Month ' + c.last : 'TGE'}</td>
                  </tr>
                ))}
                <tr className="bg-yellow-50">
                  <td className="p-3 font-bold text-gray-900">Total</td>
                  <td className="p-3 text-right font-bold text-gray-900">1,000,000,000</td>
                  <td className="p-3 text-right font-bold text-gray-900">200,000,000</td>
                  <td className="p-3" />
                  <td className="p-3 text-right font-bold text-gray-900">20.00%</td>
                  <td className="p-3" colSpan={3} />
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <p className="font-bold text-gray-900 mb-1">Worked example: Angel Round</p>
              <p className="text-sm text-gray-700">240,404,040 UHR in total. 24,040,404 UHR (10%) unlock at TGE. Nothing more unlocks for 6 months. The remaining 216,363,636 UHR then release in 18 equal monthly amounts of about 12,020,202 UHR, finishing in month 24.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <p className="font-bold text-gray-900 mb-1">Worked example: Team &amp; Founders</p>
              <p className="text-sm text-gray-700">120,000,000 UHR in total and 0 UHR at TGE. The first 12 months are a cliff. From month 13 the team receives about 3,333,333 UHR per month for 36 months, finishing in month 48.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Timeline */}
      <section className="py-16 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">05 · TIMELINE</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">Month 0 to 48 at a glance</h2>
            <p className="text-gray-600">Each row is one allocation. Each square is one month.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700 mb-4">
            <span className="flex items-center gap-2"><span className="inline-block w-4 h-4 rounded bg-black" />Unlock at TGE</span>
            <span className="flex items-center gap-2"><span className="inline-block w-4 h-4 rounded bg-gray-300" />Cliff (locked)</span>
            <span className="flex items-center gap-2"><span className="inline-block w-4 h-4 rounded bg-green-500" />Monthly release</span>
            <span className="flex items-center gap-2"><span className="inline-block w-4 h-4 rounded bg-gray-100 border border-gray-200" />Fully unlocked</span>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[720px] space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-44 shrink-0" />
                <div className="flex-1 grid gap-px" style={{ gridTemplateColumns: 'repeat(49, minmax(0, 1fr))' }}>
                  {Array.from({ length: 49 }).map((_, m) => <div key={m} className="text-[9px] text-center text-gray-500">{m % 6 === 0 ? (m === 0 ? 'T' : m) : ''}</div>)}
                </div>
              </div>
              {CATEGORIES.map(c => (
                <div key={c.name} className="flex items-center gap-2">
                  <div className="w-44 shrink-0 text-xs font-semibold text-gray-800 truncate">{c.name}</div>
                  <div className="flex-1 grid gap-px" style={{ gridTemplateColumns: 'repeat(49, minmax(0, 1fr))' }}>
                    {Array.from({ length: 49 }).map((_, m) => {
                      let cls = 'bg-gray-100 border border-gray-200';
                      let bg: string | undefined;
                      if (m === 0 && c.tge > 0) cls = 'bg-black';
                      else if (m === 0) cls = 'bg-gray-300';
                      else if (c.monthly[m] > 0) { cls = ''; bg = '#22c55e'; }
                      else if (m < c.start) cls = 'bg-gray-300';
                      return <div key={m} className={'h-5 rounded-sm ' + cls} style={bg ? { background: bg } : undefined} title={c.name + ' · month ' + m + ': ' + c.monthly[m].toLocaleString('en-US') + ' UHR'} />;
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">Liquidity and Presale are fully released at TGE. Platform Rewards and Community release from month 1 with no cliff, so they never show a locked period.</p>
        </div>
      </section>

      {/* 06 + 07 Release chart and schedule */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">06 · PLANNED RELEASE &amp; 07 · UNLOCK SCHEDULE</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">Circulating supply, month by month</h2>
            <p className="text-gray-600 max-w-3xl">Circulating supply grows from 20% at TGE to 37.89% at month 12, 68.23% at month 24, 87.91% at month 36 and 100% at month 48. Switch the views below to see the exact figures.</p>
          </div>
          <UnlockExplorer />
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">CIRCULATING SUPPLY MILESTONES</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">Cumulative unlock by allocation (% of total supply)</h2>
          </div>
          <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-black">
                  <th className="text-left p-3 font-semibold text-white">Allocation</th>
                  {MILESTONES.map(m => <th key={m} className="text-right p-3 font-semibold text-white whitespace-nowrap">{m === 0 ? 'TGE' : 'Month ' + m}</th>)}
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((c, i) => (
                  <tr key={c.name} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-3 font-semibold text-gray-900 whitespace-nowrap">{c.name}</td>
                    {MILESTONES.map(m => <td key={m} className="p-3 text-right text-gray-800">{(cumTo(c, m) / TOTAL_SUPPLY * 100).toFixed(2)}%</td>)}
                  </tr>
                ))}
                <tr className="bg-yellow-50">
                  <td className="p-3 font-bold text-gray-900 whitespace-nowrap">Circulating supply</td>
                  {MILESTONES.map(m => <td key={m} className="p-3 text-right font-bold text-gray-900">{(CATEGORIES.reduce((a, c) => a + cumTo(c, m), 0) / TOTAL_SUPPLY * 100).toFixed(2)}%</td>)}
                </tr>
                <tr className="bg-white">
                  <td className="p-3 font-semibold text-gray-900 whitespace-nowrap">Circulating tokens</td>
                  {MILESTONES.map(m => <td key={m} className="p-3 text-right text-gray-800 whitespace-nowrap">{CATEGORIES.reduce((a, c) => a + cumTo(c, m), 0).toLocaleString('en-US')}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 08 Downloads */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-500">08 · DOWNLOADS</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-2">Take the full schedule with you</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { t: 'Excel workbook', d: 'Allocation, monthly vesting, 3-year schedule, rounds and notes.', f: '/uhrate-tokenomics.xlsx' },
              { t: 'Monthly schedule (CSV)', d: '49 rows, months 0 to 48, one column per allocation.', f: '/uhrate-unlock-monthly.csv' },
              { t: 'Summary (CSV)', d: 'One row per allocation with TGE share, cliff and release period.', f: '/uhrate-allocation-summary.csv' },
            ].map(x => (
              <a key={x.t} href={x.f} download className="block bg-white border border-gray-200 rounded-2xl p-5 hover:border-black transition-colors">
                <p className="font-bold text-gray-900">{x.t} ↓</p>
                <p className="text-sm text-gray-600 mt-1">{x.d}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-5 text-sm text-gray-700">
            <p className="font-bold text-gray-900 mb-1">Important</p>
            <p>This is the planned token distribution, published for transparency. It is not an offer to sell tokens or investment advice. Months are counted from the TGE date, so every unlock date moves if the TGE date moves. Percentages are shares of the fixed 1,000,000,000 UHR supply.</p>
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