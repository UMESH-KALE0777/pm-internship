import React from 'react';
import { ArrowLeft, Trophy, Target, BookOpen, TrendingUp } from 'lucide-react';

interface AssessmentResultsProps {
  score: number;
  total: number;
  onBack: () => void;
}

export default function AssessmentResults({ score, total, onBack }: AssessmentResultsProps) {
  const percentage = Math.round((score / total) * 100);
  
  const getPerformanceLevel = (percent: number) => {
    if (percent >= 80) return { level: 'Excellent', color: 'text-green-400', bgColor: 'bg-green-500/20' };
    if (percent >= 60) return { level: 'Good', color: 'text-blue-400', bgColor: 'bg-blue-500/20' };
    if (percent >= 40) return { level: 'Average', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' };
    return { level: 'Needs Improvement', color: 'text-red-400', bgColor: 'bg-red-500/20' };
  };

  const performance = getPerformanceLevel(percentage);

  const recommendations = [
    {
      icon: BookOpen,
      title: 'Study Product Strategy',
      description: 'Focus on product-market fit and feature prioritization frameworks'
    },
    {
      icon: Target,
      title: 'Practice Data Analysis',
      description: 'Work on metrics interpretation and A/B testing concepts'
    },
    {
      icon: TrendingUp,
      title: 'Build UX Knowledge',
      description: 'Learn user research methods and design thinking principles'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-white hover:text-blue-300 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-3">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <h1 className="text-xl font-bold text-white">Assessment Results</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Card */}
        <div className="text-center mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 mb-8">
            <div className="mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">Assessment Complete!</h2>
              <p className="text-xl text-blue-200">Here's how you performed</p>
            </div>

            {/* Score Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-white mb-2">{score}/{total}</div>
                <div className="text-blue-200">Questions Correct</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-white mb-2">{percentage}%</div>
                <div className="text-blue-200">Score Percentage</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <div className={`text-2xl font-bold mb-2 ${performance.color}`}>
                  {performance.level}
                </div>
                <div className="text-blue-200">Performance Level</div>
              </div>
            </div>

            {/* Performance Indicator */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-white font-medium">Your Score</span>
                <span className={`font-semibold ${performance.color}`}>
                  {percentage}%
                </span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>

            {/* Performance Badge */}
            <div className={`inline-flex items-center px-6 py-3 rounded-full ${performance.bgColor} border border-white/20`}>
              <span className={`text-lg font-semibold ${performance.color}`}>
                {performance.level} Performance
              </span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Recommendations for Improvement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <rec.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{rec.title}</h4>
                <p className="text-blue-200 text-sm">{rec.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Ready for the Next Step?</h3>
          <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
            Now that you've completed the assessment, you can apply for PM internships 
            tailored to your skill level and interests.
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Return to Dashboard
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                ✓
              </div>
              <span className="text-white font-medium">Skills Selection</span>
            </div>
            <div className="w-16 h-0.5 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                ✓
              </div>
              <span className="text-white font-medium">Assessment</span>
            </div>
            <div className="w-16 h-0.5 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                3
              </div>
              <span className="text-white font-medium">Results</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}