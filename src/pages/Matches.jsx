import { useState } from 'react';
import { users, skillCategories } from '../data';
import UserCard from '../components/UserCard';

export default function Matches({ onNavigate }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredUsers, setFilteredUsers] = useState(users);

    const handleCategoryFilter = (category) => {
        setSelectedCategory(category);
        if (category === 'All') {
            setFilteredUsers(users);
        } else {
            setFilteredUsers(
                users.filter((user) =>
                    user.skillsOffered.some((skill) => skill.category === category)
                )
            );
        }
    };

    const handleConnect = (user) => {
        alert(`Connection request sent to ${user.name}!`);
        onNavigate('messages');
    };

    return (
        <div className="p-8 space-y-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-ind indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
                <h2 className="text-3xl font-bold mb-2">Find Your Perfect Match</h2>
                <p className="text-indigo-100 text-lg">
                    Discover users with complementary skills and start your learning journey
                </p>
            </div>

            {/* Filter Pills */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                <div className="flex flex-wrap gap-3">
                    <div className="flex items-center space-x-2 text-gray-600 mr-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        <span className="font-bold text-sm">Filter by Category:</span>
                    </div>
                    {skillCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => handleCategoryFilter(category)}
                            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 ${selectedCategory === category
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200'
                                    : 'bg-gray-100 border-2 border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-300'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Match Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm mb-1 font-medium">Total Matches</p>
                            <p className="text-2xl font-bold text-gray-900">{filteredUsers.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm mb-1 font-medium">High Compatibility</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {filteredUsers.filter(u => u.matchPercentage >= 90).length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm mb-1 font-medium">Online Now</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {filteredUsers.filter(u => u.online).length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Matches Grid */}
            <div className="space-y-6">
                <div className="flex items-center justify-between bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900">
                        Recommended for You
                    </h3>
                    <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-600 font-medium">Sort by:</span>
                        <select className="bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-2 text-gray-900 text-sm font-medium focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all">
                            <option>Match %</option>
                            <option>Rating</option>
                            <option>Experience</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredUsers.map((user) => (
                        <UserCard key={user.id} user={user} onConnect={handleConnect} />
                    ))}
                </div>

                {filteredUsers.length === 0 && (
                    <div className="bg-white rounded-2xl border-2 border-gray-200 text-center py-16 shadow-lg">
                        <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-gray-600 text-lg font-medium">No matches found in this category</p>
                        <p className="text-gray-500 text-sm mt-2">Try selecting a different filter</p>
                    </div>
                )}
            </div>
        </div>
    );
}
