import { dashboardStats, users } from '../data';

export default function Dashboard({ user }) {
    const stats = [
        {
            label: 'Total Matches',
            value: dashboardStats.totalMatches,
            icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
            gradient: 'from-indigo-500 to-purple-600',
            bgColor: 'from-indigo-50 to-purple-50'
        },
        {
            label: 'Active Exchanges',
            value: dashboardStats.activeExchanges,
            icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
            gradient: 'from-pink-500 to-rose-600',
            bgColor: 'from-pink-50 to-rose-50'
        },
        {
            label: 'Completed Sessions',
            value: dashboardStats.completedSessions,
            icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
            gradient: 'from-green-500 to-emerald-600',
            bgColor: 'from-green-50 to-emerald-50'
        },
        {
            label: 'Average Rating',
            value: dashboardStats.averageRating.toFixed(1),
            icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
            gradient: 'from-yellow-400 to-orange-500',
            bgColor: 'from-yellow-50 to-orange-50'
        }
    ];

    return (
        <div className="p-8 space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
                <h2 className="text-3xl font-bold mb-2">
                    Welcome back, {user.name.split(' ')[0]}! 👋
                </h2>
                <p className="text-indigo-100 text-lg">
                    Here's what's happening with your skill exchanges today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className={`bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 group`}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                                </svg>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Matches */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-900">Recent Matches</h3>
                        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                            View All →
                        </button>
                    </div>
                    <div className="space-y-4">
                        {users.slice(0, 3).map((matchedUser) => (
                            <div key={matchedUser.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl hover:shadow-md transition-all cursor-pointer border border-indigo-100">
                                <div className="relative">
                                    <img
                                        src={matchedUser.avatar}
                                        alt={matchedUser.name}
                                        className="w-14 h-14 rounded-xl border-2 border-white shadow-md"
                                    />
                                    {matchedUser.online && (
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900">{matchedUser.name}</h4>
                                    <p className="text-sm text-gray-600">
                                        {matchedUser.skillsOffered[0].name}
                                    </p>
                                </div>
                                <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-bold border border-green-200">
                                    {matchedUser.matchPercentage}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                        <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300 font-semibold">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span>Find New Matches</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 p-4 bg-white border-2 border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-50 transition-all font-semibold">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span>Add New Skill</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 p-4 bg-white border-2 border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-50 transition-all font-semibold">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Schedule Session</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Skills Overview */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Your Skills Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="flex items-center justify-between mb-5">
                            <h4 className="font-semibold text-gray-900">Skills You Offer</h4>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-bold border border-indigo-200">
                                {user.skillsOffered.length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {user.skillsOffered.map((skill) => (
                                <div key={skill.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                                    <span className="text-gray-900 font-medium">{skill.name}</span>
                                    <span className="text-sm px-3 py-1 bg-indigo-200 text-indigo-800 rounded-lg font-semibold">{skill.level}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-5">
                            <h4 className="font-semibold text-gray-900">Skills You Want</h4>
                            <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-lg text-sm font-bold border border-pink-200">
                                {user.skillsWanted.length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {user.skillsWanted.map((skill) => (
                                <div key={skill.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-100">
                                    <span className="text-gray-900 font-medium">{skill.name}</span>
                                    <span className="text-sm px-3 py-1 bg-pink-200 text-pink-800 rounded-lg font-semibold">{skill.level}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
