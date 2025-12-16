import { useState } from 'react';

export default function Register({ onRegister, onSwitchToLogin }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        skillsOffered: '',
        skillsWanted: '',
        experience: 'beginner'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            onRegister();
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="w-full max-w-md">
                {/* Logo and Title */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 mb-6 shadow-lg shadow-indigo-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-3">Join SkillExchange</h1>
                    <p className="text-gray-600 text-lg">Start learning and teaching today—it's free!</p>
                </div>

                {/* Progress Indicator */}
                <div className="mb-10">
                    <div className="flex items-center justify-center space-x-4">
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= 1 ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-300' : 'bg-gray-200 text-gray-500'
                                }`}>
                                1
                            </div>
                            <span className={`ml-2 text-sm font-semibold ${step >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>
                                Account
                            </span>
                        </div>
                        <div className={`w-20 h-1 rounded-full ${step >= 2 ? 'bg-gradient-to-r from-indigo-600 to-purple-600' : 'bg-gray-200'}`}></div>
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= 2 ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-300' : 'bg-gray-200 text-gray-500'
                                }`}>
                                2
                            </div>
                            <span className={`ml-2 text-sm font-semibold ${step >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>
                                Skills
                            </span>
                        </div>
                    </div>
                </div>

                {/* Registration Form */}
                <div className="bg-white rounded-3xl p-8 border border-indigo-100 shadow-xl shadow-indigo-100/50">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 ? (
                            <>
                                {/* Step 1: Account Details */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                        required
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Step 2: Skills Setup */}
                                <div>
                                    <label htmlFor="skillsOffered" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Skills You Can Teach
                                    </label>
                                    <textarea
                                        id="skillsOffered"
                                        name="skillsOffered"
                                        value={formData.skillsOffered}
                                        onChange={handleChange}
                                        placeholder="e.g., Python Programming, Graphic Design, Photography"
                                        rows="3"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="skillsWanted" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Skills You Want to Learn
                                    </label>
                                    <textarea
                                        id="skillsWanted"
                                        name="skillsWanted"
                                        value={formData.skillsWanted}
                                        onChange={handleChange}
                                        placeholder="e.g., UI/UX Design, Web Development, Marketing"
                                        rows="3"
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Overall Experience Level
                                    </label>
                                    <select
                                        id="experience"
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="expert">Expert</option>
                                    </select>
                                </div>
                            </>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-2">
                            {step === 2 && (
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex-1 bg-gray-100 border-2 border-gray-200 text-gray-700 py-3.5 px-6 rounded-xl font-bold hover:bg-gray-200 transition-all"
                                >
                                    Back
                                </button>
                            )}
                            <button
                                type="submit"
                                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 px-6 rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300 transform hover:scale-[1.02]"
                            >
                                {step === 1 ? 'Next Step' : 'Create Account'}
                            </button>
                        </div>
                    </form>

                    {/* Login Link */}
                    <p className="mt-8 text-center text-gray-600">
                        Already have an account?{' '}
                        <button
                            onClick={onSwitchToLogin}
                            className="text-indigo-600 hover:text-indigo-700 font-bold transition-colors"
                        >
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
