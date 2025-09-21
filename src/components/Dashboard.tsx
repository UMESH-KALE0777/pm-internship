import React from 'react';
import { User, BookOpen, Briefcase, LogOut, Brain, Target, TrendingUp } from 'lucide-react';

interface DashboardProps {
  user: any;
  onStartAssessment: () => void;
  onApplyInternship: () => void;
  onLogout: () => void;
}

export default function Dashboard({ user, onStartAssessment, onApplyInternship, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-white">AI PM InternHub</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-white">
                <User className="w-5 h-5" />
                <span>Welcome, {user.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 px-3 py-2 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Your Gateway to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Product Management</span> Excellence
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Discover your potential with AI-powered assessments and find the perfect PM internship opportunities tailored to your skills and aspirations.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">95%</h3>
            <p className="text-blue-200">Placement Success Rate</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">500+</h3>
            <p className="text-blue-200">Partner Companies</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">₹4.2L</h3>
            <p className="text-blue-200">Average Stipend</p>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Assessment Card */}
          <div className="group bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Skill Assessment</h3>
                <p className="text-blue-200">Discover your PM potential</p>
              </div>
            </div>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Take our comprehensive AI-powered assessment to evaluate your product management skills across various domains. Get personalized insights and recommendations based on your performance.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center text-blue-200">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                <span>Comprehensive assessment across multiple PM domains</span>
              </div>
              <div className="flex items-center text-blue-200">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                <span>Skills evaluation across multiple PM domains</span>
              </div>
              <div className="flex items-center text-blue-200">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                <span>Instant results with detailed feedback</span>
              </div>
            </div>
            <button
              onClick={onStartAssessment}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg group-hover:shadow-xl"
            >
              Start Assessment
            </button>
          </div>

          {/* Apply Internship Card */}
          <div className="group bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Apply for Internship</h3>
                <p className="text-purple-200">Find your perfect match</p>
              </div>
            </div>
            <p className="text-purple-100 mb-8 leading-relaxed">
              Get personalized internship recommendations based on your profile, skills, and preferences. Our AI matches you with the best PM opportunities from top companies.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center text-purple-200">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                <span>AI-powered opportunity matching</span>
              </div>
              <div className="flex items-center text-purple-200">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                <span>Top 3 personalized recommendations</span>
              </div>
              <div className="flex items-center text-purple-200">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                <span>Detailed company and role insights</span>
              </div>
            </div>
            <button
              onClick={onApplyInternship}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-lg group-hover:shadow-xl"
            >
              Apply for PM Internship
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Why Choose AI PM InternHub?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">AI-Powered</h4>
              <p className="text-blue-200 text-sm">Smart algorithms for perfect matches</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Personalized</h4>
              <p className="text-blue-200 text-sm">Tailored recommendations for you</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Top Companies</h4>
              <p className="text-blue-200 text-sm">Opportunities with industry leaders</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Career Growth</h4>
              <p className="text-blue-200 text-sm">Clear path to PM excellence</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}