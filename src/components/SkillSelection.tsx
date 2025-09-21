import React, { useState } from 'react';
import { ArrowLeft, X, ArrowRight, Brain } from 'lucide-react';
import { Skill } from '../types';

interface SkillSelectionProps {
  onBack: () => void;
  onNext: (skills: Skill[]) => void;
}

export default function SkillSelection({ onBack, onNext }: SkillSelectionProps) {
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !selectedSkills.find(skill => skill.name.toLowerCase() === newSkill.toLowerCase())) {
      setSelectedSkills([...selectedSkills, { name: newSkill.trim(), level: 'beginner' }]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillName: string) => {
    setSelectedSkills(selectedSkills.filter(skill => skill.name !== skillName));
  };

  const updateSkillLevel = (skillName: string, level: 'beginner' | 'intermediate' | 'expert') => {
    setSelectedSkills(selectedSkills.map(skill => 
      skill.name === skillName ? { ...skill, level } : skill
    ));
  };

  const handleNext = () => {
    if (selectedSkills.length > 0) {
      onNext(selectedSkills);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addSkill();
    }
  };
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
              <Brain className="w-6 h-6 text-blue-400" />
              <h1 className="text-xl font-bold text-white">Skill Assessment</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Select Your Skills</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Choose the skills you want to be assessed on and indicate your proficiency level. This will help us create a personalized assessment for you.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          {/* Add Skill Section */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-white mb-4">
              Add Skills (Select at least 1 skill)
            </label>
            <div className="flex space-x-3">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter a skill (e.g., Product Strategy, Data Analysis)"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={addSkill}
                disabled={!newSkill.trim()}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  newSkill.trim()
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                }`}
              >
                Add
              </button>
            </div>
          </div>

          {/* Selected Skills */}
          {selectedSkills.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Selected Skills & Proficiency</h3>
              <div className="space-y-4">
                {selectedSkills.map((skill) => (
                  <div key={skill.name} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-white">{skill.name}</h4>
                      <button
                        onClick={() => removeSkill(skill.name)}
                        className="text-red-400 hover:text-red-300 transition-colors duration-200"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex space-x-3">
                      {(['beginner', 'intermediate', 'expert'] as const).map((level) => (
                        <button
                          key={level}
                          onClick={() => updateSkillLevel(skill.name, level)}
                          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                            skill.level === level
                              ? 'bg-blue-500 text-white shadow-lg'
                              : 'bg-white/10 text-blue-200 hover:bg-white/20'
                          }`}
                        >
                          {level.charAt(0).toUpperCase() + level.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next Button */}
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={selectedSkills.length === 0}
              className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedSkills.length > 0
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
                  : 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>Proceed to Assessment</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                1
              </div>
              <span className="text-white font-medium">Skills Selection</span>
            </div>
            <div className="w-16 h-0.5 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold">
                2
              </div>
              <span className="text-white/60">Assessment</span>
            </div>
            <div className="w-16 h-0.5 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold">
                3
              </div>
              <span className="text-white/60">Results</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}