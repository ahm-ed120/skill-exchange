export default function UserCard({ user, onConnect }) {
    return (
        <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-start space-x-4">
                {/* Avatar */}
                <div className="relative">
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-16 h-16 rounded-xl border-2 border-gray-200 group-hover:border-indigo-300 transition-all shadow-md"
                    />
                    {user.online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
                    )}
                </div>

                {/* User Info */}
                <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{user.name}</h3>
                            <div className="flex items-center space-x-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`w-4 h-4 ${i < Math.floor(user.rating) ? 'text-yellow-400' : 'text-gray-300'
                                            }`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                                <span className="text-sm text-gray-600 ml-2 font-medium">
                                    {user.rating} ({user.totalReviews})
                                </span>
                            </div>
                        </div>
                        <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-bold border border-green-200">
                            {user.matchPercentage}%
                        </span>
                    </div>

                    {/* Skills Offered */}
                    <div className="mb-3">
                        <p className="text-xs text-gray-500 mb-2 font-semibold">Can Teach:</p>
                        <div className="flex flex-wrap gap-2">
                            {user.skillsOffered.slice(0, 3).map((skill) => (
                                <span
                                    key={skill.id}
                                    className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-200"
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Skills Wanted */}
                    <div className="mb-4">
                        <p className="text-xs text-gray-500 mb-2 font-semibold">Wants to Learn:</p>
                        <div className="flex flex-wrap gap-2">
                            {user.skillsWanted.slice(0, 3).map((skill) => (
                                <span
                                    key={skill.id}
                                    className="px-3 py-1 bg-pink-100 text-pink-700 rounded-lg text-xs font-semibold border border-pink-200"
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => onConnect(user)}
                            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 px-4 rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300 text-sm"
                        >
                            Connect
                        </button>
                        <button className="px-4 py-2.5 bg-white border-2 border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-50 transition-all text-sm font-bold">
                            View Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
