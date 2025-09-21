import React, { useState } from 'react';
import { ArrowLeft, GraduationCap, Search, X } from 'lucide-react';
import { InternshipApplication as ApplicationData } from '../types';
import { educationLevels, sectors, locationTypes } from '../data/mockData';

interface InternshipApplicationProps {
  onBack: () => void;
  onSubmit: (data: ApplicationData) => void;
}

export default function InternshipApplication({ onBack, onSubmit }: InternshipApplicationProps) {
  const [formData, setFormData] = useState<ApplicationData>({
    educationLevel: '',
    collegeName: '',
    course: '',
    skills: [],
    interestedSector: '',
    location: ''
  });

  const [newSkill, setNewSkill] = useState('');

  const handleInputChange = (field: keyof ApplicationData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skill)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addSkill();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid = formData.educationLevel && formData.collegeName && 
                     formData.course && formData.skills.length > 0 && 
                     formData.interestedSector && formData.location;


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-white hover:text-purple-300 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-6 h-6 text-purple-400" />
              <h1 className="text-xl font-bold text-white">Internship Application</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Apply for PM Internship</h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Tell us about your background and preferences to get personalized internship recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education Level */}
            <div>
              <label className="block text-lg font-semibold text-white mb-4">
                Education Level *
              </label>
              <select
                value={formData.educationLevel}
                onChange={(e) => handleInputChange('educationLevel', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Select education level</option>
                {educationLevels.map(level => (
                  <option key={level} value={level} className="bg-gray-800">
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* College Name */}
            <div>
              <label className="block text-lg font-semibold text-white mb-4">
                College/University Name *
              </label>
              <input
                type="text"
                value={formData.collegeName}
                onChange={(e) => handleInputChange('collegeName', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter your college name"
                required
              />
            </div>

            {/* Course */}
            <div>
              <label className="block text-lg font-semibold text-white mb-4">
                Course/Major *
              </label>
              <input
                type="text"
                value={formData.course}
                onChange={(e) => handleInputChange('course', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Computer Science, MBA, etc."
                required
              />
            </div>

            {/* Interested Sector */}
            <div>
              <label className="block text-lg font-semibold text-white mb-4">
                Interested Sector *
              </label>
              <select
                value={formData.interestedSector}
                onChange={(e) => handleInputChange('interestedSector', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Select sector</option>
                {sectors.map(sector => (
                  <option key={sector} value={sector} className="bg-gray-800">
                    {sector}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Preference */}
            <div>
              <label className="block text-lg font-semibold text-white mb-4">
                Location Preference *
              </label>
              <select
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Select location type</option>
                {locationTypes.map(type => (
                  <option key={type} value={type} className="bg-gray-800">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Skills */}
            <div className="md:col-span-2">
              <label className="block text-lg font-semibold text-white mb-4">
                Skills * (Add at least one skill)
              </label>
              
              {/* Add Skill Input */}
              <div className="flex space-x-3 mb-4">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter a skill (e.g., Product Strategy, Data Analysis)"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  disabled={!newSkill.trim()}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                    newSkill.trim()
                      ? 'bg-purple-500 text-white hover:bg-purple-600'
                      : 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Add
                </button>
              </div>

              {/* Selected Skills */}
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {formData.skills.map((skill) => (
                    <div
                      key={skill}
                      className="bg-purple-500/20 text-purple-200 px-4 py-2 rounded-full flex items-center space-x-2 border border-purple-500/30"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="text-purple-300 hover:text-white transition-colors duration-200"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-12 text-center">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`flex items-center space-x-3 mx-auto px-8 py-4 rounded-xl font-semibold transition-all duration-200 ${
                isFormValid
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 shadow-lg hover:shadow-xl'
                  : 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Search className="w-5 h-5" />
              <span>Search Internships</span>
            </button>
          </div>
        </form>

        {/* Help Text */}
        <div className="mt-8 text-center">
          <p className="text-purple-200 text-sm">
            * Required fields. All information is used to provide better internship matches.
          </p>
        </div>
      </div>
    </div>
  );
}