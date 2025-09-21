import React from 'react';
import { ArrowLeft, MapPin, Calendar, TrendingUp, Star, ExternalLink, Users } from 'lucide-react';
import { InternshipApplication, Internship } from '../types';
import { mockInternships } from '../data/mockData';

interface InternshipResultsProps {
  application: InternshipApplication;
  onBack: () => void;
  onBackToDashboard: () => void;
}

export default function InternshipResults({ application, onBack, onBackToDashboard }: InternshipResultsProps) {
  // Filter internships based on application preferences
  const recommendations = mockInternships.filter(internship => {
    return internship.locationType.toLowerCase() === application.location.toLowerCase();
  }).slice(0, 3);

  // If no matches based on location, show all top 3
  const displayInternships = recommendations.length > 0 ? recommendations : mockInternships.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-white hover:text-purple-300 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Application</span>
              </button>
              <div className="w-px h-6 bg-white/20"></div>
              <button
                onClick={onBackToDashboard}
                className="text-purple-300 hover:text-white transition-colors duration-200"
              >
                Dashboard
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <Star className="w-6 h-6 text-yellow-400" />
              <h1 className="text-xl font-bold text-white">Top Recommendations</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Perfect Matches for <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">You</span>
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Based on your profile and preferences, here are the top 3 PM internship opportunities that match your skills and career goals.
          </p>
        </div>

        {/* Application Summary */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-12 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Your Application Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-300">Education</div>
              <div className="text-white font-medium">{application.educationLevel}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-300">Course</div>
              <div className="text-white font-medium">{application.course}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-300">Sector</div>
              <div className="text-white font-medium">{application.interestedSector}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-300">Location</div>
              <div className="text-white font-medium">{application.location}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <div className="text-sm text-purple-300">Skills</div>
              <div className="text-white font-medium">{application.skills.length} skills</div>
            </div>
          </div>
        </div>

        {/* Internship Recommendations */}
        <div className="space-y-8">
          {displayInternships.map((internship, index) => (
            <div
              key={internship.id}
              className="group bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl text-white ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                    index === 1 ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                    'bg-gradient-to-r from-blue-500 to-indigo-500'
                  }`}>
                    #{index + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{internship.title}</h3>
                    <div className="flex items-center space-x-2 text-purple-200">
                      <Users className="w-4 h-4" />
                      <span className="font-semibold">{internship.companyName}</span>
                    </div>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  index === 0 ? 'bg-green-500/20 text-green-300' :
                  index === 1 ? 'bg-blue-500/20 text-blue-300' :
                  'bg-purple-500/20 text-purple-300'
                }`}>
                  {index === 0 ? 'Best Match' : index === 1 ? 'Great Fit' : 'Good Match'}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Details */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2 text-purple-200">
                      <MapPin className="w-4 h-4" />
                      <span>{internship.location} • {internship.locationType}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-purple-200">
                      <Calendar className="w-4 h-4" />
                      <span>{internship.duration}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">About the Role</h4>
                    <p className="text-purple-100 leading-relaxed">{internship.description}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Career Path</h4>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="flex items-center space-x-2 text-purple-200">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm">{internship.careerPath}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Skills & Apply */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Extra Skills Needed</h4>
                    <div className="space-y-2">
                      {internship.extraSkills.map((skill) => (
                        <div
                          key={skill}
                          className="bg-white/5 rounded-lg px-3 py-2 text-purple-200 text-sm border border-white/10"
                        >
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                      <ExternalLink className="w-4 h-4" />
                      <span>Apply Now</span>
                    </button>
                    <button className="w-full bg-white/10 text-white py-3 rounded-xl font-medium hover:bg-white/20 transition-colors duration-200 border border-white/20">
                      Save for Later
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Your PM Journey?</h3>
            <p className="text-purple-200 text-lg mb-8 max-w-2xl mx-auto">
              These carefully selected opportunities are waiting for you. Apply now and take the first step toward becoming a successful Product Manager.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onBackToDashboard}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg"
              >
                Back to Dashboard
              </button>
              <button
                onClick={onBack}
                className="bg-white/10 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors duration-200 border border-white/20"
              >
                Modify Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}