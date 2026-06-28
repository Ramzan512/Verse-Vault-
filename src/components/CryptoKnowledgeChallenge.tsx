import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const QUESTIONS = [
  {
    question: "What is the primary utility of the Verse token ($VERSE)?",
    options: ["Buying NFTs", "Ecosystem utility & rewards", "Governance only", "Stablecoin backing", "Real estate tokenization"],
    answer: 1
  },
  {
    question: "Which consensus mechanism does Bitcoin use?",
    options: ["Proof of Stake", "Proof of History", "Proof of Work", "Delegated Proof of Stake", "Proof of Authority"],
    answer: 2
  },
  {
    question: "What is a 'Smart Contract'?",
    options: ["A legal document signed digitally", "A physical contract stored on blockchain", "An AI agent that trades crypto", "A centralized database", "Self-executing code on a blockchain"],
    answer: 4
  },
  {
    question: "What does 'DeFi' stand for?",
    options: ["Decentralized Finance", "Digital Fiat", "Delegated Finance", "Distributed Federation", "Deflationary Finance"],
    answer: 0
  },
  {
    question: "Which of the following is considered a 'Layer 2' scaling solution?",
    options: ["Ethereum", "Solana", "Bitcoin", "Arbitrum", "Cardano"],
    answer: 3
  },
  {
    question: "What is 'Impermanent Loss' in DeFi?",
    options: ["Losing your private keys permanently", "Temporary loss of funds due to hacking", "Loss of token value in a liquidity pool compared to holding", "A penalty for early withdrawal", "The loss of peg for a stablecoin"],
    answer: 2
  },
  {
    question: "What is a 'Seed Phrase'?",
    options: ["A password for your email", "A list of words used to recover a crypto wallet", "A phrase used to encrypt a single transaction", "A public address for receiving funds", "The code used to mine a block"],
    answer: 1
  },
  {
    question: "What is the term for when a cryptocurrency's block reward is cut in half?",
    options: ["The Merge", "The Halving", "The Fork", "The Burn", "The Snapshot"],
    answer: 1
  },
  {
    question: "What does 'DEX' mean?",
    options: ["Digital Exchange", "Decentralized Exchange", "Distributed Economy", "Direct Exchange", "Delegated Exchange"],
    answer: 1
  },
  {
    question: "What is a 'Rug Pull' in crypto?",
    options: ["A type of trading strategy", "A legitimate project failure", "A malicious scam where developers abandon a project and steal funds", "A sudden drop in Bitcoin's price", "A way to bridge tokens across chains"],
    answer: 2
  }
];

export const CryptoKnowledgeChallenge = ({ onBack }: { onBack: () => void }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState(0);

  useEffect(() => {
    if (isFinished) return;

    if (timeLeft === 0) {
      handleAnswer(-1); // Timeout
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const handleAnswer = (selectedIndex: number) => {
    if (selectedIndex === QUESTIONS[currentQuestion].answer) {
      setScore(prev => prev + 1);
    } else {
      setWrongAnswers(prev => prev + 1);
    }

    if (currentQuestion + 1 < QUESTIONS.length) {
      setCurrentQuestion(prev => prev + 1);
      setTimeLeft(15);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsFinished(true);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setWrongAnswers(0);
    setTimeLeft(15);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / QUESTIONS.length) * 100);
    let rating = 'Verse Beginner';
    if (percentage >= 90) rating = 'Verse Master';
    else if (percentage >= 75) rating = 'Verse Expert';
    else if (percentage >= 50) rating = 'Verse Explorer';

    if (percentage >= 80) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    return (
      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 p-8 shadow-sm text-center">
        <h2 className="text-2xl font-display font-bold mb-6">Crypto Challenge Complete!</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
            <p className="text-sm text-slate-500 mb-1">Correct</p>
            <p className="text-2xl font-bold text-emerald-500">{score}</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
            <p className="text-sm text-slate-500 mb-1">Wrong</p>
            <p className="text-2xl font-bold text-rose-500">{wrongAnswers}</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
            <p className="text-sm text-slate-500 mb-1">Accuracy</p>
            <p className="text-2xl font-bold text-[#2563EB]">{percentage}%</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
            <p className="text-sm text-slate-500 mb-1">Rank</p>
            <p className="text-xl font-bold text-[#F5C542]">{rating}</p>
          </div>
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={restartQuiz}
            className="px-8 py-3 bg-[#7C3AED] text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-[#6D28D9] transition-colors"
          >
            Play Again
          </button>
          <button
            onClick={onBack}
            className="px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Back To Dashboard
          </button>
        </div>
      </div>
    );
  }

  const question = QUESTIONS[currentQuestion];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold font-sans">Crypto Knowledge Challenge</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-[#2563EB]">Question {currentQuestion + 1}/{QUESTIONS.length}</span>
          <div className="flex items-center gap-2 px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-full text-sm font-bold">
            ⏱ {timeLeft}s
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-[#7C3AED] transition-all duration-300"
          style={{ width: `${((currentQuestion) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-xl font-medium mb-6 text-slate-900 dark:text-white">
            {question.question}
          </h3>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className="w-full p-4 text-left rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED] hover:bg-[#7C3AED]/5 dark:hover:bg-[#7C3AED]/10 transition-colors font-medium text-slate-700 dark:text-slate-300"
              >
                {option}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
