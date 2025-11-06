'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  TrendingUp,
  Brain,
  Zap,
  Shield,
  LineChart,
  Bot,
  ArrowRight,
  BarChart3,
  Activity,
  ChevronDown
} from 'lucide-react';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const cryptoData = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$45,234', change: '+5.2%', positive: true },
    { name: 'Ethereum', symbol: 'ETH', price: '$3,124', change: '+3.8%', positive: true },
    { name: 'Solana', symbol: 'SOL', price: '$98.45', change: '-1.2%', positive: false },
    { name: 'Cardano', symbol: 'ADA', price: '$0.58', change: '+2.1%', positive: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e] overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * -0.02,
            y: mousePosition.y * -0.02,
          }}
          style={{ bottom: '10%', right: '10%' }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">CryptoAI</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex items-center space-x-8"
            >
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#ai" className="text-gray-300 hover:text-white transition-colors">AI Assistant</a>
              <a href="#markets" className="text-gray-300 hover:text-white transition-colors">Markets</a>
              <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                Get Started
              </button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">AI-Powered Trading Intelligence</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Trade Smarter with{' '}
              <span className="gradient-text">AI Insights</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Your intelligent crypto companion. Get real-time market analysis, AI-powered predictions, and personalized trading strategies—all in one beautiful platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
              >
                <span>Start Trading</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass-effect rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-white/10 transition-all duration-300"
              >
                <span>Watch Demo</span>
                <ChevronDown className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex items-center space-x-8">
              <div>
                <div className="text-3xl font-bold text-white">250K+</div>
                <div className="text-sm text-gray-400">Active Traders</div>
              </div>
              <div className="w-px h-12 bg-gray-700" />
              <div>
                <div className="text-3xl font-bold text-white">$2.5B</div>
                <div className="text-sm text-gray-400">Trading Volume</div>
              </div>
              <div className="w-px h-12 bg-gray-700" />
              <div>
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-sm text-gray-400">Uptime</div>
              </div>
            </div>
          </motion.div>

          {/* Live Market Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-effect rounded-2xl p-6 glow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Live Markets</h3>
                <div className="flex items-center space-x-2 text-green-400">
                  <Activity className="w-4 h-4" />
                  <span className="text-sm">Live</span>
                </div>
              </div>

              <div className="space-y-4">
                {cryptoData.map((crypto, index) => (
                  <motion.div
                    key={crypto.symbol}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-sm font-bold">
                        {crypto.symbol.substring(0, 1)}
                      </div>
                      <div>
                        <div className="font-semibold">{crypto.name}</div>
                        <div className="text-sm text-gray-400">{crypto.symbol}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{crypto.price}</div>
                      <div className={`text-sm ${crypto.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {crypto.change}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">AI Recommendation</span>
                  <div className="flex items-center space-x-2">
                    <Brain className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400 font-semibold">Strong Buy Signal</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Powered by <span className="gradient-text">Advanced AI</span>
          </h2>
          <p className="text-xl text-gray-400">Everything you need to dominate crypto markets</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Brain,
              title: 'AI Trading Assistant',
              description: 'Get personalized insights and recommendations powered by advanced machine learning algorithms.',
              color: 'from-purple-500 to-pink-500'
            },
            {
              icon: LineChart,
              title: 'Real-Time Analytics',
              description: 'Track market trends with advanced charts and indicators. Make data-driven decisions.',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              icon: Shield,
              title: 'Secure Trading',
              description: 'Bank-level security with multi-signature wallets and cold storage protection.',
              color: 'from-green-500 to-emerald-500'
            },
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Execute trades in milliseconds with our optimized infrastructure and low latency.',
              color: 'from-yellow-500 to-orange-500'
            },
            {
              icon: BarChart3,
              title: 'Portfolio Analytics',
              description: 'Comprehensive portfolio tracking with profit/loss analysis and tax reporting.',
              color: 'from-red-500 to-pink-500'
            },
            {
              icon: TrendingUp,
              title: 'Smart Predictions',
              description: 'AI-powered price predictions using historical data and market sentiment analysis.',
              color: 'from-indigo-500 to-purple-500'
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Assistant Section */}
      <section id="ai" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="glass-effect rounded-3xl p-12 glow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
                <Bot className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Meet Your AI Assistant</span>
              </div>

              <h2 className="text-4xl font-bold mb-6">
                Your Personal <span className="gradient-text">Crypto Expert</span>
              </h2>

              <p className="text-lg text-gray-400 mb-8">
                Ask anything about crypto—from market analysis to trading strategies. Our AI assistant understands context, learns from your preferences, and provides actionable insights 24/7.
              </p>

              <div className="space-y-4">
                {[
                  'Real-time market analysis and price predictions',
                  'Personalized trading strategies based on your risk profile',
                  'Instant answers to crypto questions',
                  'Portfolio optimization recommendations',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-black/30 rounded-2xl p-6 border border-purple-500/30"
            >
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">👤</span>
                  </div>
                  <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 flex-1">
                    <p className="text-sm">Should I buy Bitcoin right now?</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl rounded-tl-none p-4 flex-1">
                    <p className="text-sm mb-2">Based on current market analysis:</p>
                    <ul className="text-sm space-y-1 text-gray-300">
                      <li>• BTC showing strong bullish momentum (+5.2%)</li>
                      <li>• Support level: $43,500</li>
                      <li>• Resistance: $46,800</li>
                      <li>• <span className="text-green-400 font-semibold">Recommendation: Consider buying on dips</span></li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-center py-4">
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center space-x-2 text-purple-400"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of traders using AI to maximize their crypto profits
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300"
            >
              Get Started Free
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 backdrop-blur-xl bg-black/20 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">CryptoAI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Your intelligent crypto trading companion powered by advanced AI.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 CryptoAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
