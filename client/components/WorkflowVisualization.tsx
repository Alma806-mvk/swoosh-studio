import { useState, useEffect } from 'react';

export function WorkflowVisualization() {
  const [currentStep, setCurrentStep] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [showWorkflow, setShowWorkflow] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const promptText = "On new Stripe charge, wait 1 hour, then check if customer exists in HubSpot. If not, create contact. Then, send a personalized Slack notification to the #sales channel with the customer's name and amount.";

  useEffect(() => {
    const sequence = async () => {
      // Step 1: Show command line interface
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCurrentStep(1);

      // Step 2: Type the prompt
      await new Promise(resolve => setTimeout(resolve, 500));
      setCurrentStep(2);
      
      // Typing animation
      for (let i = 0; i <= promptText.length; i++) {
        setTypedText(promptText.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 30));
      }

      // Step 3: Wait then dissolve text and show workflow
      await new Promise(resolve => setTimeout(resolve, 1500));
      setCurrentStep(3);
      setShowWorkflow(true);

      // Step 4: Show download buttons
      await new Promise(resolve => setTimeout(resolve, 2000));
      setShowButtons(true);

      // Reset after showing complete animation
      await new Promise(resolve => setTimeout(resolve, 3000));
      setCurrentStep(0);
      setTypedText('');
      setShowWorkflow(false);
      setShowButtons(false);
    };

    sequence();
    const interval = setInterval(sequence, 12000); // Repeat every 12 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto bg-gray-900/40 rounded-2xl border border-gray-700/50 overflow-hidden backdrop-blur-sm">
      {/* Command Line Interface */}
      <div className={`transition-all duration-1000 ${currentStep >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Terminal Header */}
        <div className="bg-gray-800/60 px-6 py-3 border-b border-gray-700/50 flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="text-gray-400 text-sm ml-4">FlowForge CLI</div>
        </div>

        {/* Terminal Content */}
        <div className="p-6 space-y-4 min-h-[400px] relative">
          {currentStep >= 1 && (
            <div className="space-y-2">
              <div className="text-gray-500 text-sm">→ flowforge create</div>
              {currentStep >= 2 && (
                <div className="space-y-1">
                  <div className="text-gray-400 text-sm">Describe your workflow:</div>
                  <div className={`text-white font-mono text-sm leading-relaxed transition-opacity duration-1000 ${currentStep === 3 ? 'opacity-0' : 'opacity-100'}`}>
                    {typedText}
                    {currentStep === 2 && <span className="animate-pulse">|</span>}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Workflow Diagram */}
          <div className={`transition-all duration-1000 absolute inset-6 ${showWorkflow ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center h-full">
              {/* Stripe Node */}
              <div className="workflow-node animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-electric-blue rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">S</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">Stripe</div>
                    <div className="text-gray-400 text-xs">New Charge</div>
                  </div>
                </div>
              </div>

              {/* Wait Node */}
              <div className="workflow-node animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">W</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">Wait</div>
                    <div className="text-gray-400 text-xs">1 Hour</div>
                  </div>
                </div>
              </div>

              {/* HubSpot Node */}
              <div className="workflow-node animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">H</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">HubSpot</div>
                    <div className="text-gray-400 text-xs">Check/Create</div>
                  </div>
                </div>
              </div>

              {/* Slack Node */}
              <div className="workflow-node animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">Sl</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">Slack</div>
                    <div className="text-gray-400 text-xs">Notify #sales</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
              <defs>
                <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00A4FF" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#00A4FF" stopOpacity="0.4"/>
                </linearGradient>
              </defs>
              
              {/* Connecting lines between nodes - these will be drawn with animation */}
              {showWorkflow && (
                <>
                  <path 
                    d="M 25% 50% L 40% 50%" 
                    stroke="url(#connectionGradient)" 
                    strokeWidth="2" 
                    fill="none"
                    className="animate-draw-line"
                    style={{ animationDelay: '1s' }}
                  />
                  <path 
                    d="M 60% 50% L 75% 50%" 
                    stroke="url(#connectionGradient)" 
                    strokeWidth="2" 
                    fill="none"
                    className="animate-draw-line"
                    style={{ animationDelay: '1.2s' }}
                  />
                  <path 
                    d="M 85% 50% L 95% 50%" 
                    stroke="url(#connectionGradient)" 
                    strokeWidth="2" 
                    fill="none"
                    className="animate-draw-line"
                    style={{ animationDelay: '1.4s' }}
                  />
                </>
              )}
            </svg>
          </div>

          {/* Download Buttons */}
          {showButtons && (
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
              <button className="px-6 py-3 bg-electric-blue text-white rounded-lg hover:bg-blue-500 transition-all duration-200 font-medium electric-glow">
                Download .json
              </button>
              <button className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 font-medium">
                View AI Deployment Guide
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
