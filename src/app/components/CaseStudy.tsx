import { motion } from 'motion/react';
import { Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CaseStudy() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-950" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm uppercase tracking-wider font-semibold">
            Case Study
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Enterprise ERP System
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            How we transformed a manufacturing company's operations with a custom
            ERP solution, reducing operational costs by 35% and improving
            efficiency by 50%.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left - Problem & Solution */}
          <div className="space-y-8">
            {/* Problem Statement */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-red-500/30 transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 p-3 shrink-0">
                  <Target className="w-full h-full text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    The Problem
                  </h3>
                  <div className="h-1 w-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full" />
                </div>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Legacy systems causing data silos across 12 departments
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Manual inventory tracking leading to frequent stockouts
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Delayed reporting preventing real-time decision making
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Integration challenges with existing supply chain partners
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Solution Approach */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 p-3 shrink-0">
                  <Lightbulb className="w-full h-full text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    The Solution
                  </h3>
                  <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                </div>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>
                    Microservices architecture with Angular frontend and ASP.NET
                    Core APIs
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>
                    Real-time inventory tracking using SignalR and IoT sensors
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>
                    Advanced analytics dashboard with predictive insights
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>
                    RESTful APIs for seamless third-party integrations
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Right - Architecture Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  System Architecture
                </h3>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1749068372456-5567c4a6bd49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzA0ODM2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Architecture Diagram"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="backdrop-blur-sm bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Frontend</div>
                    <div className="text-white font-semibold">Angular 16</div>
                  </div>
                  <div className="backdrop-blur-sm bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Backend</div>
                    <div className="text-white font-semibold">.NET 8</div>
                  </div>
                  <div className="backdrop-blur-sm bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Database</div>
                    <div className="text-white font-semibold">SQL Server</div>
                  </div>
                  <div className="backdrop-blur-sm bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Cloud</div>
                    <div className="text-white font-semibold">Azure</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="backdrop-blur-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 p-3 shrink-0">
                <TrendingUp className="w-full h-full text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Results & Impact
                </h3>
                <div className="h-1 w-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { metric: '35%', label: 'Cost Reduction', icon: CheckCircle2 },
                { metric: '50%', label: 'Efficiency Increase', icon: CheckCircle2 },
                { metric: '98%', label: 'User Satisfaction', icon: CheckCircle2 },
                { metric: '2.5x', label: 'ROI in First Year', icon: CheckCircle2 },
              ].map((result, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="text-center"
                >
                  <result.icon className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text mb-2">
                    {result.metric}
                  </div>
                  <div className="text-gray-300 text-sm">{result.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-green-500/20">
              <p className="text-gray-300 text-center italic">
                "This system has transformed how we operate. Real-time visibility
                across all operations has been a game-changer for our business."
              </p>
              <p className="text-green-400 text-center mt-2 font-semibold">
                — CTO, Manufacturing Solutions Inc.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
