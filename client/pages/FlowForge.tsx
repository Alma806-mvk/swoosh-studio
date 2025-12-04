import { useState } from 'react';
import { WorkflowVisualization } from '../components/WorkflowVisualization';

export default function FlowForge() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Here you would typically send the email to your backend
      console.log('Email submitted:', email);
    }
  };

  const isValidEmail = (email: string) => {
    return email.includes('@') && email.includes('.');
  };

  return (
    <div className="min-h-screen space-background flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-24">
      {/* Floating accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-to-r from-purple-500/8 to-pink-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-cyan-500/12 to-blue-500/12 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="max-w-6xl w-full text-center space-y-12 relative z-10">
        {/* Hero Section */}
        <div className="space-y-8">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Prompt. Deploy. Done.
          </h1>

          {/* Sub-headline */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
            FlowForge is the AI command line for workflow automation. Describe any n8n process in plain English, 
            and get a production-ready workflow and a complete deployment guide in seconds. Stop wrestling with nodes. Start shipping.
          </p>

          {/* CTA Section */}
          <div className="space-y-6 max-w-2xl mx-auto">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full sm:w-96 px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-electric-blue transition-all duration-200 text-lg"
                  />
                  <button
                    type="submit"
                    disabled={!isValidEmail(email)}
                    className="w-full sm:w-auto px-8 py-4 bg-electric-blue text-white font-semibold rounded-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed electric-glow text-lg"
                  >
                    Join the Waitlist
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
                <p className="text-green-400 text-lg font-medium">
                  🎉 You're in! We'll notify you when FlowForge launches.
                </p>
              </div>
            )}

            {/* Scarcity Line */}
            <p className="text-sm sm:text-base text-gray-400 font-medium">
              Join the vanguard of builders and lock in a lifetime 50% discount. 
              <span className="text-electric-blue font-semibold"> Limited to the first 500 members.</span>
            </p>
          </div>
        </div>

        {/* Workflow Visualization */}
        <div className="mt-16">
          <WorkflowVisualization />
        </div>

        {/* Features Section */}
        <div className="mt-32 mb-32 space-y-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center leading-tight">
            The Future of Automation is <span className="text-electric-blue">Effortless</span>.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Feature 1: Prompt, Don't Build */}
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Prompt, Don't Build.</h3>
              <p className="text-gray-300 leading-relaxed">
                Stop wrestling with complex UIs and endless node configurations. Describe your goal in a
                single sentence and let FlowForge architect an entire workflow for you. What used to take an
                afternoon now takes less than a minute.
              </p>
            </div>

            {/* Feature 2: AI Deployment Guide */}
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">The AI Deployment Guide.</h3>
              <p className="text-gray-300 leading-relaxed">
                Generating a workflow is only half the battle. FlowForge is the only tool that provides a
                dynamic step-by-step guide to get your workflow live, including API key instructions,
                webhook setup, and authentication help.
              </p>
            </div>

            {/* Feature 3: Built for n8n Power User */}
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Built for the n8n Power User.</h3>
              <p className="text-gray-300 leading-relaxed">
                We're obsessively focused on the n8n ecosystem. Our AI understands complex expressions,
                community nodes, and advanced logic that generic assistants can't handle. This is the
                co-pilot you've always wanted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
