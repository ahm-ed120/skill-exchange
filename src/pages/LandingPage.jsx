export default function LandingPage({ onGetStarted, onLogin }) {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
            {/* Decorative Background Elements for Hero Only */}
            <div className="absolute inset-0 pointer-events-none -z-10 h-screen overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[120px] animate-blob mix-blend-multiply"></div>
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply"></div>
                <div className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-pink-50/30 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply"></div>
            </div>

            {/* Navigation - Distinct White Background with Shadow */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-300">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3 group cursor-pointer" onClick={onGetStarted}>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:shadow-indigo-300 transition-all duration-300 transform group-hover:rotate-6">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">SkillExchange</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#features" className="text-slate-600 hover:text-indigo-600 font-semibold transition-colors relative group">
                            Features
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                        <a href="#how-it-works" className="text-slate-600 hover:text-indigo-600 font-semibold transition-colors relative group">
                            How it Works
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                        <a href="#testimonials" className="text-slate-600 hover:text-indigo-600 font-semibold transition-colors relative group">
                            Testimonials
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onLogin}
                            className="px-6 py-2.5 text-slate-700 hover:text-indigo-700 transition-colors font-bold"
                        >
                            Sign In
                        </button>
                        <button
                            onClick={onGetStarted}
                            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300 transform hover:scale-105 active:scale-95"
                        >
                            Get Started Free
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section - White Background */}
            <section className="pt-32 pb-24 px-6 relative bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Content */}
                        <div className="space-y-8 animate-slide-up relative z-10">
                            <div className="inline-block px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full shadow-sm animate-fade-in">
                                <span className="text-indigo-700 text-sm font-bold flex items-center gap-2">
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
                                    </span>
                                    Join 10,000+ Learners Today
                                </span>
                            </div>

                            <h1 className="text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                                Learn Anything,
                                <br />
                                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-text">
                                    Teach Everything
                                </span>
                            </h1>

                            <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
                                The world's first platform where you can exchange skills with anyone, anywhere.
                                No money required—just your passion to learn and share knowledge!
                            </p>

                            <div className="flex items-center space-x-4 pt-4">
                                <button
                                    onClick={onGetStarted}
                                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-indigo-200 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 group shadow-indigo-100 shadow-lg"
                                >
                                    Start Learning Free
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                                <button className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold text-lg hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300 flex items-center gap-2 group">
                                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Watch Demo
                                </button>
                            </div>

                            <div className="flex items-center space-x-10 pt-8 border-t border-slate-100">
                                <div className="animate-slide-up-delay-1">
                                    <p className="text-4xl font-extrabold text-slate-900">10K+</p>
                                    <p className="text-slate-500 font-semibold mt-1">Active Learners</p>
                                </div>
                                <div className="h-12 w-px bg-slate-200"></div>
                                <div className="animate-slide-up-delay-2">
                                    <p className="text-4xl font-extrabold text-slate-900">50K+</p>
                                    <p className="text-slate-500 font-semibold mt-1">Skills Exchanges</p>
                                </div>
                                <div className="h-12 w-px bg-slate-200"></div>
                                <div className="animate-slide-up-delay-3">
                                    <p className="text-4xl font-extrabold text-slate-900">98%</p>
                                    <p className="text-slate-500 font-semibold mt-1">Satisfaction</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Visual */}
                        <div className="relative animate-float pt-10 lg:pt-0">
                            {/* Background Circle to separate from bg */}
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/50 to-purple-100/50 rounded-full blur-3xl transform scale-90 -z-10"></div>

                            <div className="relative bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-100 border border-white/50 ring-1 ring-white/50">
                                <div className="space-y-6">
                                    {/* Mock User Cards with Staggered Animation */}
                                    <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 transform hover:scale-[1.02] transition-transform duration-300 cursor-pointer animate-slide-up-delay-1 relative z-20">
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 border-4 border-white shadow-md"></div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-lg">Sarah Johnson</p>
                                                <p className="text-sm text-slate-500 font-medium">Python Expert</p>
                                            </div>
                                            <span className="ml-auto px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-200 shadow-sm animate-pulse">95% Match</span>
                                        </div>
                                        <div className="flex gap-2 flex-wrap">
                                            <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold ring-1 ring-indigo-100">Python</span>
                                            <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold ring-1 ring-purple-100">Data Science</span>
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 transform hover:scale-[1.02] transition-transform duration-300 cursor-pointer animate-slide-up-delay-2 ml-10 relative z-10">
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-4 border-white shadow-md"></div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-lg">Michael Chen</p>
                                                <p className="text-sm text-slate-500 font-medium">UI/UX Designer</p>
                                            </div>
                                            <span className="ml-auto px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-200 shadow-sm">92% Match</span>
                                        </div>
                                        <div className="flex gap-2 flex-wrap">
                                            <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold ring-1 ring-blue-100">Figma</span>
                                            <span className="px-3 py-1.5 bg-cyan-50 text-cyan-700 rounded-lg text-xs font-bold ring-1 ring-cyan-100">Design</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Elements with distinct backgrounds */}
                                <div className="absolute -top-8 -right-8 animate-float-delayed z-30">
                                    <div className="bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 flex items-center gap-3 transform rotate-3 hover:rotate-0 transition-all">
                                        <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Skill Level</p>
                                            <p className="font-bold text-slate-900 text-lg">Expert</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -bottom-8 -left-8 animate-float z-30">
                                    <div className="bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 flex items-center gap-3 transform -rotate-3 hover:rotate-0 transition-all">
                                        <div className="p-3 bg-pink-50 rounded-xl text-pink-500">
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Rating</p>
                                            <p className="font-bold text-slate-900 text-lg">5.0 Star</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section - Slate 50 Background for Contrast */}
            <section id="how-it-works" className="py-24 px-6 bg-slate-50 relative z-10 border-t border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 animate-slide-up">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">How SkillExchange Works</h2>
                        <p className="text-xl text-slate-600 font-medium">Get started in three simple steps</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '1',
                                title: 'Create Your Profile',
                                description: 'Sign up and list the skills you can teach and the skills you want to learn.',
                                icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
                                gradient: 'from-blue-500 to-cyan-500',
                                color: 'blue'
                            },
                            {
                                step: '2',
                                title: 'Find Perfect Matches',
                                description: 'Our smart algorithm connects you with users who want to learn what you teach.',
                                icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
                                gradient: 'from-indigo-500 to-purple-500',
                                color: 'indigo'
                            },
                            {
                                step: '3',
                                title: 'Start Exchanging',
                                description: 'Connect with your matches, schedule sessions, and start your mutual learning journey.',
                                icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
                                gradient: 'from-pink-500 to-rose-500',
                                color: 'pink'
                            }
                        ].map((item, i) => (
                            <div key={i} className={`relative group animate-slide-up-delay-${i + 1}`}>
                                {/* White Card with strong shadow to pop off Slate 50 */}
                                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 group-hover:-translate-y-2 h-full relative overflow-hidden">
                                    {/* Hover Gradient Background */}
                                    <div className={`absolute inset-0 bg-gradient-to-br from-${item.color}-50/30 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                    <div className="relative z-10">
                                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-8 shadow-lg transform group-hover:rotate-6 transition-transform duration-500`}>
                                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                            </svg>
                                        </div>
                                        <div className="absolute top-4 right-6 text-9xl font-black text-slate-50 select-none group-hover:scale-110 transition-transform duration-500">{item.step}</div>
                                        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-700 transition-colors relative z-10">{item.title}</h3>
                                        <p className="text-slate-600 leading-relaxed font-medium group-hover:text-slate-700 relative z-10">{item.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section - White Background */}
            <section id="features" className="py-24 px-6 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="text-indigo-600 font-extrabold tracking-widest uppercase text-xs mb-3 block animate-fade-in">Everything You Need</span>
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Powerful Features for Better Learning</h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">We provide the tools you need to connect, share, and grow effectively.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
                                title: 'Smart AI Matching',
                                description: 'Our intelligent algorithm finds perfect skill exchange partners based on compatibility and learning goals.',
                                color: 'indigo',
                                delay: '0'
                            },
                            {
                                icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
                                title: 'Real-time Messaging',
                                description: 'Integrated chat system lets you communicate seamlessly with your learning partners anytime.',
                                color: 'purple',
                                delay: '1'
                            },
                            {
                                icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
                                title: 'Session Scheduling',
                                description: 'Built-in calendar to schedule and manage your learning sessions with automatic reminders.',
                                color: 'pink',
                                delay: '2'
                            },
                            {
                                icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.784.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
                                title: 'Rating & Reviews',
                                description: 'Build trust with transparent ratings and reviews from the community after each exchange.',
                                color: 'yellow',
                                delay: '3'
                            },
                            {
                                icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                                title: 'Progress Tracking',
                                description: 'Monitor your learning journey with detailed analytics and achievement milestones.',
                                color: 'green',
                                delay: '4'
                            },
                            {
                                icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
                                title: 'Secure Platform',
                                description: 'Your data is protected with enterprise-grade security and privacy controls.',
                                color: 'blue',
                                delay: '5'
                            }
                        ].map((feature, i) => (
                            <div key={i} className={`bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group cursor-pointer animate-slide-up-delay-${i % 3 + 1}`}>
                                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                    <svg className={`w-8 h-8 text-${feature.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-700 transition-colors">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed font-medium">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section - Distinct Gradient Background */}
            <section id="testimonials" className="py-24 px-6 bg-gradient-to-b from-indigo-50 to-white relative overflow-hidden border-t border-indigo-100">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Loved by Learners Worldwide</h2>
                        <p className="text-xl text-slate-600 font-medium">See what our community has to say</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Emma Rodriguez',
                                role: 'Graphic Designer',
                                avatar: 'from-pink-400 to-rose-400',
                                text: 'I learned Python in exchange for teaching design. Best decision ever! The platform made it so easy to find the perfect match.',
                                rating: 5
                            },
                            {
                                name: 'James Wilson',
                                role: 'Marketing Specialist',
                                avatar: 'from-blue-400 to-cyan-400',
                                text: 'SkillExchange connected me with amazing people. I\'ve learned photography and taught digital marketing. Can\'t recommend it enough!',
                                rating: 5
                            },
                            {
                                name: 'Sophia Chen',
                                role: 'Software Developer',
                                avatar: 'from-indigo-400 to-purple-400',
                                text: 'The quality of connections here is incredible. Everyone is passionate and helpful. I\'ve grown so much in just 3 months!',
                                rating: 5
                            }
                        ].map((testimonial, i) => (
                            <div key={i} className="bg-white rounded-3xl p-8 border border-white shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                                <div className="flex items-center space-x-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, j) => (
                                        <svg key={j} className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform delay-75" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-slate-700 mb-8 leading-relaxed italic text-lg opacity-90 group-hover:opacity-100 transition-opacity">"{testimonial.text}"</p>
                                <div className="flex items-center space-x-4">
                                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.avatar} border-4 border-slate-50 shadow-md group-hover:scale-110 transition-transform`}></div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">{testimonial.name}</p>
                                        <p className="text-sm text-slate-500 font-bold uppercase tracking-wide">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - White with floating card */}
            <section className="py-24 px-6 bg-white relative">
                <div className="max-w-5xl mx-auto text-center relative">
                    <div className="relative bg-gradient-to-r from-indigo-600 to-purple-700 rounded-[3rem] p-16 shadow-2xl shadow-indigo-200 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
                        {/* Decorative Background Circles */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500 opacity-20 rounded-full blur-3xl -ml-20 -mb-20 mix-blend-multiply"></div>

                        <h2 className="text-5xl font-extrabold text-white mb-6 relative z-10 tracking-tight">Ready to Start Your Learning Journey?</h2>
                        <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto relative z-10 font-medium">Join thousands of learners and teachers exchanging skills every day. It's completely free!</p>
                        <div className="flex items-center justify-center gap-4 relative z-10">
                            <button
                                onClick={onGetStarted}
                                className="px-10 py-5 bg-white text-indigo-700 rounded-xl font-bold text-lg hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.7)] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
                            >
                                Create Free Account →
                            </button>
                        </div>
                        <p className="text-indigo-200 mt-6 font-semibold relative z-10 text-sm tracking-wide">✨ No credit card required • Start learning in under 2 minutes</p>
                    </div>
                </div>
            </section>

            {/* Footer - Slate 900 for contrast at the bottom */}
            <footer className="bg-slate-900 text-slate-300 py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        <div>
                            <div className="flex items-center space-x-2 mb-6 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">SkillExchange</span>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium">Democratizing learning through skill exchange. Create connections, share knowledge, and grow together.</p>
                            <div className="flex space-x-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 bg-slate-800 rounded-full hover:bg-indigo-600 transition-colors cursor-pointer flex items-center justify-center border border-slate-700 hover:border-indigo-500">
                                        <div className="w-5 h-5 bg-slate-400 rounded-sm hover:bg-white transition-colors"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {[
                            { title: 'Product', links: ['Features', 'Pricing', 'Success Stories', 'FAQ', 'Support'] },
                            { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'] },
                            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'Guidelines'] }
                        ].map((col, i) => (
                            <div key={i}>
                                <h4 className="font-bold text-white mb-8 tracking-wide uppercase text-sm">{col.title}</h4>
                                <ul className="space-y-4">
                                    {col.links.map((link, j) => (
                                        <li key={j}>
                                            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium hover:translate-x-1 block duration-200">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center font-medium">
                        <p>© 2024 SkillExchange. All rights reserved.</p>
                        <p className="mt-4 md:mt-0 flex items-center gap-1">Made with <span className="text-red-500 animate-pulse">❤️</span> for learners worldwide</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
