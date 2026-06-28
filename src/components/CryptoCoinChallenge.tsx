import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Loader2 } from 'lucide-react';

const INITIAL_COIN_IMAGES: Record<string, string> = {
  'Bitcoin': 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg',
  'Ethereum': 'https://cryptologos.cc/logos/ethereum-eth-logo.svg',
  'BNB': 'https://cryptologos.cc/logos/bnb-bnb-logo.svg',
  'Solana': 'https://cryptologos.cc/logos/solana-sol-logo.svg',
  'Avalanche': 'https://cryptologos.cc/logos/avalanche-avax-logo.svg',
  'Sui': 'https://cryptologos.cc/logos/sui-sui-logo.svg',
  'Render': 'https://cryptologos.cc/logos/render-token-rndr-logo.svg',
  'Aptos': 'https://cryptologos.cc/logos/aptos-apt-logo.svg',
  'Arbitrum': 'https://cryptologos.cc/logos/arbitrum-arb-logo.svg',
  'Optimism': 'https://cryptologos.cc/logos/optimism-ethereum-op-logo.svg',
  'Toncoin': 'https://cryptologos.cc/logos/toncoin-ton-logo.svg',
  'Verse': 'https://assets.coingecko.com/coins/images/28414/large/Verse.png'
};

const preloadImage = (name: string, url: string): Promise<{ name: string, url: string, success: boolean }> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ name, url, success: true });
    img.onerror = () => resolve({ name, url, success: false });
    img.src = url;
  });
};

// Simple shuffle function
const shuffleArray = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const getOptions = (target: string, allCoins: string[]) => {
  const others = allCoins.filter(n => n !== target);
  const shuffledOthers = shuffleArray(others).slice(0, 3); // 3 wrong + 1 correct = 4 options
  return shuffleArray([target, ...shuffledOthers]);
};

export const CryptoCoinChallenge = ({ onBack }: { onBack: () => void }) => {
  const [questions, setQuestions] = useState<{target: string, options: string[]}[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [imagesLoading, setImagesLoading] = useState(true);
  const [validImages, setValidImages] = useState<Record<string, string>>({});

  const initGame = (availableCoins: string[]) => {
    const selectedTargets = shuffleArray(availableCoins).slice(0, 8);
    setQuestions(selectedTargets.map(target => ({
      target,
      options: getOptions(target, availableCoins)
    })));
    setCurrentQuestion(0);
    setScore(0);
    setWrongAnswers(0);
    setTimeLeft(15);
    setIsFinished(false);
  };

  useEffect(() => {
    let mounted = true;
    
    const loadImages = async () => {
      setImagesLoading(true);
      const results = await Promise.all(
        Object.entries(INITIAL_COIN_IMAGES).map(([name, url]) => preloadImage(name, url))
      );
      
      if (!mounted) return;

      const loadedImages = results.reduce((acc, curr) => {
        if (curr.success) {
          acc[curr.name] = curr.url;
        }
        return acc;
      }, {} as Record<string, string>);
      
      setValidImages(loadedImages);
      setImagesLoading(false);
      
      initGame(Object.keys(loadedImages));
    };
    
    loadImages();
    
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (imagesLoading || isFinished || questions.length === 0) return;

    if (timeLeft === 0) {
      handleAnswer(''); // Timeout
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isFinished, questions, imagesLoading]);

  const handleAnswer = (selectedCoin: string) => {
    if (selectedCoin === questions[currentQuestion].target) {
      setScore(prev => prev + 1);
    } else {
      setWrongAnswers(prev => prev + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(prev => prev + 1);
      setTimeLeft(15);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    initGame(Object.keys(validImages));
  };

  if (imagesLoading) {
    return (
      <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-[32px] border border-slate-700 p-8 shadow-sm text-white flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#F5C542] mb-4" />
        <p className="text-slate-400 font-medium animate-pulse">Loading challenge assets...</p>
      </div>
    );
  }

  if (questions.length === 0) return null;

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    let rating = 'Verse Beginner';
    if (percentage >= 90) rating = 'Verse Master';
    else if (percentage >= 75) rating = 'Verse Expert';
    else if (percentage >= 50) rating = 'Verse Explorer';

    if (percentage >= 80) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
      });
    }

    return (
      <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-[32px] border border-slate-700 p-8 shadow-sm text-center text-white relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#F5C542]/10 rounded-full blur-3xl"></div>
        <h2 className="text-2xl font-display font-bold mb-6 z-10 relative">Coin Recognition Complete!</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 z-10 relative">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Correct</p>
            <p className="text-2xl font-bold text-emerald-400">{score}</p>
          </div>
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Wrong</p>
            <p className="text-2xl font-bold text-rose-400">{wrongAnswers}</p>
          </div>
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Accuracy</p>
            <p className="text-2xl font-bold text-[#F5C542]">{percentage}%</p>
          </div>
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-sm text-slate-400 mb-1">Rank</p>
            <p className="text-xl font-bold text-[#7C3AED]">{rating}</p>
          </div>
        </div>
        <div className="flex justify-center gap-4 relative z-10">
          <button
            onClick={restartQuiz}
            className="px-8 py-3 bg-[#F5C542] text-slate-900 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-[#d4a831] transition-colors"
          >
            Play Again
          </button>
          <button
            onClick={onBack}
            className="px-8 py-3 bg-white/10 text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-white/20 transition-colors border border-white/10"
          >
            Back To Dashboard
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-[32px] border border-slate-700 p-8 shadow-sm text-white relative overflow-hidden">
      <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-xl font-bold font-sans">Coin Recognition</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-[#F5C542]">Level {currentQuestion + 1}/{questions.length}</span>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/10 text-white rounded-full text-sm font-bold border border-white/10">
            ⏱ {timeLeft}s
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          <h3 className="text-center text-2xl font-bold mb-8 text-white">
            Select the {question.target} logo
          </h3>
          <div className="grid grid-cols-2 gap-4 mx-auto max-w-lg">
            {question.options.map((coinName, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(coinName)}
                className="aspect-square flex flex-col items-center justify-center p-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#F5C542]/50 transition-all rounded-3xl gap-4 group"
              >
                <img 
                  src={validImages[coinName]} 
                  alt={`${coinName} logo`} 
                  className="w-16 h-16 md:w-20 md:h-20 object-contain pointer-events-none group-hover:scale-110 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
