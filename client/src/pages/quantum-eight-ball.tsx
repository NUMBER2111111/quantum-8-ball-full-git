import React, { useState, useEffect } from 'react';

const QuantumEightBall = () => {
  const [answer, setAnswer] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, speed: number}>>([]);
  
  // Freemium State Management
  const [freeQuestionsLeft, setFreeQuestionsLeft] = useState(3);
  const [isPremium, setIsPremium] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Premium Experience States
  const [premiumEffects, setPremiumEffects] = useState({
    showQuantumTunnel: false,
    showDimensionalRift: false,
    showCosmicEnergyBurst: false,
    showMultiverseAlignment: false
  });

  const quantumAnswers = [
    "Your entangled other says: YES! 🌟",
    "Quantum vibes: TOTALLY! ✨",
    "The multiverse is throwing down: NO WAY 💫",
    "Entanglement detected: MAYBE! 🔮",
    "Your quantum twin agrees: ABSOLUTELY! 👯",
    "The universe just dropped a bomb: YES! 💣",
    "Quantum connection says: ASK AGAIN! 🚀",
    "Your other self vibes: DEFINITELY! 🌈",
    "Multiverse throwing shade: DOUBTFUL 😎",
    "Entangled energy: SUPER YES! ⚡",
    "Your quantum bestie says: NO! 💎",
    "The cosmos is serving: MAYBE! 🌙",
    "Interdimensional message: TOTALLY! 🛸",
    "Your parallel you agrees: FOR SURE! 🎯",
    "Quantum realm dropped truth: NOT NOW! ⭐",
    "Entangled wisdom: YESSS! 🦄",
    "The universe is speaking: WAIT! 🌸",
    "Your other half vibes: ABSOLUTELY! 💫",
    "Quantum connection strong: NO DOUBT! 🔥",
    "Multiverse just said: YOU KNOW IT! 🎉",
    // One exclusive premium experience included in free tier
    "🔥 Your quantum twin is SCREAMING yes! This is your moment!"
  ];

  const premiumAnswers = [
    "🔥 Your quantum twin is SCREAMING yes! This is your moment!",
    "💎 Premium insight: The multiverse is literally conspiring for you!",
    "👑 Elite quantum reading: Your parallel self says GO FOR IT!",
    "🌟 VIP truth bomb: Your entangled other is doing a happy dance!",
    "⚡ Premium vibes only: This is a MASSIVE yes from all dimensions!",
    "🦄 Exclusive quantum wisdom: Your other self says you're destined for this!",
    "🎯 Premium prediction: 99.7% probability of SUCCESS!",
    "🔮 Elite truth: Your quantum twin just dropped the ultimate YES!",
    "💫 Premium multiverse consensus: This is YOUR time to shine!",
    "🚀 VIP quantum reading: Your parallel you is cheering you on!"
  ];

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 3 + 2
    }));
    setParticles(newParticles);

    // Check for existing premium status
    const savedPremium = localStorage.getItem('quantumPremium');
    if (savedPremium === 'true') {
      setIsPremium(true);
    }

    // Load free questions count
    const savedQuestions = localStorage.getItem('freeQuestionsLeft');
    if (savedQuestions) {
      setFreeQuestionsLeft(parseInt(savedQuestions));
    }

    // Reset questions daily
    resetDailyQuestions();
  }, []);

  const resetDailyQuestions = () => {
    const lastReset = localStorage.getItem('lastReset');
    const today = new Date().toDateString();
    
    if (lastReset !== today && !isPremium) {
      setFreeQuestionsLeft(3);
      localStorage.setItem('freeQuestionsLeft', '3');
      localStorage.setItem('lastReset', today);
    }
  };

  const resetExperience = () => {
    // Clear all stored data
    localStorage.removeItem('quantumPremium');
    localStorage.removeItem('freeQuestionsLeft');
    localStorage.removeItem('lastReset');
    
    // Reset states
    setIsPremium(false);
    setFreeQuestionsLeft(3);
    setAnswer('');
    setIsShaking(false);
    setIsRevealing(false);
    setShowUpgradeModal(false);
    setShowSuccess(false);
    setPremiumEffects({
      showQuantumTunnel: false,
      showDimensionalRift: false,
      showCosmicEnergyBurst: false,
      showMultiverseAlignment: false
    });
  };

  const handleShake = () => {
    if (isShaking) return;
    
    // Check if user can ask question
    if (!isPremium && freeQuestionsLeft <= 0) {
      setShowUpgradeModal(true);
      return;
    }
    
    setIsShaking(true);
    setAnswer('');
    setIsRevealing(false);

    // Deduct free question if not premium
    if (!isPremium) {
      const newCount = freeQuestionsLeft - 1;
      setFreeQuestionsLeft(newCount);
      localStorage.setItem('freeQuestionsLeft', newCount.toString());
    }

    // Premium experience with special effects
    if (isPremium) {
      // Trigger premium quantum tunnel effect
      setPremiumEffects(prev => ({ ...prev, showQuantumTunnel: true }));
      
      // Add sound effect simulation
      navigator.vibrate && navigator.vibrate([100, 50, 100, 50, 200]);
      
      setTimeout(() => {
        setPremiumEffects(prev => ({ ...prev, showDimensionalRift: true }));
      }, 500);
      
      setTimeout(() => {
        setPremiumEffects(prev => ({ ...prev, showCosmicEnergyBurst: true }));
      }, 1000);
      
      setTimeout(() => {
        setPremiumEffects(prev => ({ ...prev, showMultiverseAlignment: true }));
      }, 1500);
    }

    // Simulate quantum calculation delay
    setTimeout(() => {
      const answerPool = isPremium ? [...quantumAnswers, ...premiumAnswers] : quantumAnswers;
      const randomAnswer = answerPool[Math.floor(Math.random() * answerPool.length)];
      setAnswer(randomAnswer);
      setIsShaking(false);
      setIsRevealing(true);
      
      // Reset premium effects after answer is revealed
      if (isPremium) {
        setTimeout(() => {
          setPremiumEffects({
            showQuantumTunnel: false,
            showDimensionalRift: false,
            showCosmicEnergyBurst: false,
            showMultiverseAlignment: false
          });
        }, 2000);
      }

      // Show upgrade modal after 2nd question for engagement
      if (!isPremium && freeQuestionsLeft === 1) {
        setTimeout(() => {
          setShowUpgradeModal(true);
        }, 3000);
      }
    }, isPremium ? 3000 : 2000);
  };

  const handleSquarePayment = async (plan: string) => {
    try {
      // Show payment processing modal
      setShowPaymentModal(true);
      
      // In production, this would integrate with Square Web Payments SDK
      // For now, simulate the payment process
      setTimeout(() => {
        setShowPaymentModal(false);
        setIsPremium(true);
        setFreeQuestionsLeft(999); // Unlimited
        localStorage.setItem('quantumPremium', 'true');
        setShowUpgradeModal(false);
        setShowSuccess(true);
        
        setTimeout(() => setShowSuccess(false), 3000);
      }, 2000);
      
    } catch (error) {
      console.error('Payment failed:', error);
      setShowPaymentModal(false);
      alert('Payment failed. Please try again.');
    }
  };

  const switchPlan = (plan: string) => {
    setSelectedPlan(plan);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute bg-cyan-400 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.id * 0.1}s`,
              animationDuration: `${particle.speed}s`
            }}
          />
        ))}
      </div>

      {/* PREMIUM QUANTUM EFFECTS - All the bells and whistles! */}
      {isPremium && (
        <>
          {/* Quantum Tunnel Effect */}
          {premiumEffects.showQuantumTunnel && (
            <div className="fixed inset-0 pointer-events-none z-30">
              <div className="absolute inset-0 bg-gradient-conic from-purple-500 via-cyan-500 to-purple-500 opacity-20 animate-spin"></div>
              <div className="absolute inset-0 bg-gradient-radial from-transparent via-cyan-500/10 to-purple-900/30 animate-pulse"></div>
              {Array.from({ length: 50 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${0.5 + Math.random()}s`
                  }}
                />
              ))}
            </div>
          )}

          {/* Dimensional Rift */}
          {premiumEffects.showDimensionalRift && (
            <div className="fixed inset-0 pointer-events-none z-40">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-yellow-400 rounded-full animate-pulse opacity-60">
                <div className="absolute inset-4 border-2 border-orange-500 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-8 border border-yellow-300 rounded-full animate-spin-reverse"></div>
                <div className="absolute inset-12 border border-orange-300 rounded-full animate-spin-slow"></div>
              </div>
            </div>
          )}

          {/* Cosmic Energy Burst */}
          {premiumEffects.showCosmicEnergyBurst && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-16 bg-gradient-to-t from-yellow-400 to-orange-500 rounded-full animate-ping opacity-80"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) rotate(${i * 18}deg)`,
                    transformOrigin: '50% 200px',
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          )}

          {/* Multiverse Alignment */}
          {premiumEffects.showMultiverseAlignment && (
            <div className="fixed inset-0 pointer-events-none z-60">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-transparent to-cyan-900/30 animate-pulse"></div>
              <div className="absolute top-0 left-0 w-full h-full">
                {Array.from({ length: 12 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-32 h-32 border-2 border-yellow-300 rounded-full opacity-30 animate-pulse"
                    style={{
                      left: `${20 + (i * 60) % 80}%`,
                      top: `${10 + (i * 70) % 80}%`,
                      animationDelay: `${i * 0.2}s`,
                      animationDuration: `${2 + Math.random()}s`
                    }}
                  />
                ))}
              </div>
              {/* Floating mystical symbols */}
              <div className="absolute inset-0">
                {['✨', '🌟', '⭐', '🔮', '🌙', '💫', '⚡', '🚀'].map((symbol, i) => (
                  <div
                    key={i}
                    className="absolute text-4xl animate-bounce opacity-70"
                    style={{
                      left: `${10 + i * 11}%`,
                      top: `${15 + (i * 20) % 70}%`,
                      animationDelay: `${i * 0.3}s`,
                      color: i % 2 === 0 ? '#fbbf24' : '#06b6d4'
                    }}
                  >
                    {symbol}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Premium Audio Visual Feedback */}
          {(premiumEffects.showQuantumTunnel || premiumEffects.showDimensionalRift) && (
            <div className="fixed top-4 left-4 z-70 bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-6 py-3 rounded-full font-bold text-sm animate-pulse">
              🌌 PREMIUM QUANTUM EXPERIENCE ACTIVATED
            </div>
          )}
        </>
      )}

      {/* Premium Status Bar */}
      <div className="fixed top-4 right-4 z-20 flex gap-2">
        {isPremium ? (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full font-bold text-sm">
            👑 PREMIUM ACTIVE
          </div>
        ) : (
          <div className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded-full font-bold text-sm">
            🆓 {freeQuestionsLeft} questions left
          </div>
        )}
        
        {/* Reset Button */}
        <button
          onClick={resetExperience}
          className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-2 rounded-full font-bold text-xs hover:scale-105 transition-all duration-200"
          title="Reset Experience"
        >
          🔄 RESET
        </button>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-bold text-sm z-50 transition-all duration-300">
          🎉 Premium Activated! Unlimited quantum connections unlocked!
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-4 animate-float">
            QUANTUM 8-BALL
          </h1>
          <p className="text-cyan-300 text-lg md:text-xl mb-2">In contact with your entangled other</p>
          <p className="text-purple-300 text-md md:text-lg">and they are throwin down truth bombs!</p>
        </div>

        {/* Main Interactive Ball */}
        <div className="relative mb-12 flex justify-center">
          <div 
            className={`cursor-pointer relative transition-all duration-300 ${
              isShaking ? 'animate-shake scale-110' : 'hover:scale-105'
            }`}
            onClick={handleShake}
          >
            <div className={`w-72 h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-gray-800 to-black border-4 ${isPremium ? 'border-yellow-400 shadow-yellow-500/20' : 'border-cyan-400 shadow-cyan-500/20'} relative overflow-hidden shadow-2xl transition-all duration-300`}>
              
              {/* Premium Glow Effect */}
              {isPremium && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 animate-pulse"></div>
              )}
              
              {/* Quantum Energy Rings */}
              <div className={`absolute inset-4 rounded-full border-2 ${isPremium ? 'border-yellow-500' : 'border-cyan-500'} opacity-30 animate-spin-slow`}></div>
              <div className={`absolute inset-8 rounded-full border ${isPremium ? 'border-orange-500' : 'border-purple-500'} opacity-20 animate-spin-reverse`}></div>
              
              {/* Center Window */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-36 h-28 md:w-40 md:h-32 bg-gradient-to-b from-blue-900 to-purple-900 rounded-lg border border-cyan-400 flex items-center justify-center p-4">
                <div className="text-center">
                  {isShaking ? (
                    <>
                      <div className="w-6 h-6 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                      <p className="text-cyan-300 text-xs">Your quantum twin is thinking...</p>
                    </>
                  ) : answer ? (
                    <p className={`text-cyan-300 text-center text-xs font-medium px-2 transition-all duration-1000 ${
                      isRevealing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                    }`}>
                      {answer}
                    </p>
                  ) : (
                    <p className="text-cyan-300 text-center text-xs opacity-50">
                      {!isPremium && freeQuestionsLeft <= 0 
                        ? 'Upgrade for unlimited questions!' 
                        : 'Tap to connect with the multiverse!'
                      }
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-center text-cyan-300 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">🤔</span>
              <p className="text-sm md:text-base">Think of your burning question</p>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">✨</span>
              <p className="text-sm md:text-base">Tap the quantum sphere</p>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">💥</span>
              <p className="text-sm md:text-base">Get truth bombs from your entangled other!</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-black/30 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 text-center hover:bg-black/40 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">👯</div>
            <h3 className="text-cyan-400 font-bold mb-3 text-lg">Quantum Twin Connection</h3>
            <p className="text-cyan-300 text-sm leading-relaxed">Chat with your parallel universe self and get insights from across dimensions!</p>
          </div>
          
          <div className="bg-black/30 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 text-center hover:bg-black/40 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">💣</div>
            <h3 className="text-purple-400 font-bold mb-3 text-lg">Truth Bomb Alerts</h3>
            <p className="text-purple-300 text-sm leading-relaxed">Get real answers that hit different - no sugar coating, just quantum truth!</p>
          </div>
          
          <div className="bg-black/30 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 text-center hover:bg-black/40 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-cyan-400 font-bold mb-3 text-lg">Instant Vibes</h3>
            <p className="text-cyan-300 text-sm leading-relaxed">Faster than texting your bestie - quantum entanglement at light speed!</p>
          </div>
        </div>

        {/* Premium Features Teaser */}
        <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/30 rounded-xl p-6 text-center mb-8">
          <div className="text-4xl mb-4">👑</div>
          <h3 className="text-yellow-400 font-bold mb-3 text-xl">Premium Quantum Experiences</h3>
          <p className="text-yellow-300 mb-4">Unlock exclusive premium answers, unlimited questions, and VIP quantum readings!</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-yellow-400">⚡</span>
              <span className="text-yellow-300">Unlimited quantum connections</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-orange-400">🎯</span>
              <span className="text-orange-300">Premium truth bombs with 99.7% accuracy</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-yellow-400">💎</span>
              <span className="text-yellow-300">Exclusive VIP quantum wisdom</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-orange-400">🌟</span>
              <span className="text-orange-300">Elite multiverse consensus readings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-400 rounded-xl p-6 max-w-md w-full animate-pulse-glow">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">👑</div>
              <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-3">Unlock Quantum Premium!</h2>
              <p className="text-purple-300 text-lg">Your entangled other has SO much more to tell you!</p>
            </div>

            {!isPremium && freeQuestionsLeft <= 0 && (
              <div className="bg-red-900/30 border border-red-500 rounded-lg p-4 mb-6">
                <div className="text-red-400 font-bold text-center text-lg">🚨 Free Limit Reached</div>
                <div className="text-red-300 text-sm text-center mt-1">You've used all your daily quantum connections</div>
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">⚡</span>
                  <span className="text-cyan-400 font-bold">Unlimited Questions</span>
                </div>
                <p className="text-cyan-300 text-sm">Ask your quantum twin anything, anytime!</p>
              </div>

              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">💎</span>
                  <span className="text-purple-400 font-bold">Premium Truth Bombs</span>
                </div>
                <p className="text-purple-300 text-sm">Get exclusive premium answers with VIP insights!</p>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">🌟</span>
                  <span className="text-yellow-400 font-bold">Elite Quantum Status</span>
                </div>
                <p className="text-yellow-300 text-sm">Golden glow effects and premium visual experience!</p>
              </div>
            </div>

            {/* Pricing Toggle */}
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gray-800 rounded-full p-1 flex">
                <button 
                  onClick={() => switchPlan('monthly')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedPlan === 'monthly' 
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white' 
                      : 'text-gray-300'
                  }`}
                >
                  Monthly
                </button>
                <button 
                  onClick={() => switchPlan('yearly')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedPlan === 'yearly' 
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white' 
                      : 'text-gray-300'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="space-y-4 mb-6">
              {selectedPlan === 'yearly' ? (
                <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-2 border-green-500 rounded-lg p-4 relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    BEST VALUE - 83% OFF
                  </div>
                  <div className="text-center pt-2">
                    <div className="text-2xl font-bold text-green-400">$19.99/year</div>
                    <div className="text-green-300 text-sm">Just $1.67/month</div>
                    <div className="text-gray-400 text-xs line-through mt-1">$35.88 monthly price</div>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">$2.99/month</div>
                    <div className="text-cyan-300 text-sm">Billed monthly</div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={() => handleSquarePayment(selectedPlan)}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                Upgrade Now
              </button>
              <button 
                onClick={() => setShowUpgradeModal(false)}
                className="px-6 py-3 border border-gray-600 text-gray-400 rounded-lg hover:border-gray-500 hover:text-gray-300 transition-all duration-200"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Processing Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-purple-500 rounded-xl p-8 max-w-sm w-full text-center">
            <div className="text-5xl mb-4">💳</div>
            <h3 className="text-2xl font-bold text-purple-400 mb-4">Processing Payment</h3>
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-purple-300 text-sm">Connecting to quantum payment dimension...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuantumEightBall;
