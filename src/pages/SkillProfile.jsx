import { useState } from 'react';
import { currentUser } from '../data';
import SkillCard from '../components/SkillCard';
import Modal from '../components/Modal';

export default function SkillProfile() {
    const [user, setUser] = useState(currentUser);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState(''); // 'offered' or 'wanted'
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        level: 'Beginner'
    });

    const handleAddSkill = (type) => {
        setModalType(type);
        setFormData({ name: '', category: '', level: 'Beginner' });
        setShowModal(true);
    };

    const handleEditSkill = (skill) => {
        alert(`Edit skill: ${skill.name}`);
    };

    const handleDeleteSkill = (skill) => {
        const confirmDelete = window.confirm(`Delete ${skill.name}?`);
        if (confirmDelete) {
            alert(`${skill.name} deleted!`);
        }
    };

    const handleSubmitSkill = (e) => {
        e.preventDefault();
        const newSkill = {
            id: Date.now(),
            ...formData
        };

        if (modalType === 'offered') {
            setUser({
                ...user,
                skillsOffered: [...user.skillsOffered, newSkill]
            });
        } else {
            setUser({
                ...user,
                skillsWanted: [...user.skillsWanted, newSkill]
            });
        }

        setShowModal(false);
    };

    return (
        <div className="p-8 space-y-8">
            {/* Profile Header */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 shadow-xl relative overflow-hidden">
                {/* Background Decorative Gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 pointer-events-none"></div>

                <div className="relative flex items-start space-x-6">
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-24 h-24 rounded-2xl border-4 border-indigo-100 shadow-lg"
                    />
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h2>
                        <p className="text-gray-600 mb-4 text-lg">{user.email}</p>
                        <div className="flex items-center gap-8">
                            <div>
                                <div className="flex items-center space-x-1 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < Math.floor(user.rating) ? 'text-yellow-400' : 'text-gray-300'
                                                }`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500 font-medium">
                                    {user.rating} ({user.totalReviews} reviews)
                                </p>
                            </div>
                            <div className="h-12 w-px bg-gray-200"></div>
                            <div>
                                <p className="text-2xl font-bold text-indigo-600 mb-1">{user.completedExchanges}</p>
                                <p className="text-sm text-gray-500 font-medium">Completed Exchanges</p>
                            </div>
                            <div className="h-12 w-px bg-gray-200"></div>
                            <div>
                                <p className="text-2xl font-bold text-purple-600 mb-1">
                                    {new Date(user.joined).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                </p>
                                <p className="text-sm text-gray-500 font-medium">Member Since</p>
                            </div>
                        </div>
                    </div>
                    <button className="px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm hover:shadow-md">
                        Edit Profile
                    </button>
                </div>
            </div>

            {/* Skills I Offer */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">Skills I Offer</h3>
                        <p className="text-gray-600">Skills you can teach to others</p>
                    </div>
                    <button
                        onClick={() => handleAddSkill('offered')}
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <span>Add Skill</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {user.skillsOffered.map((skill) => (
                        <SkillCard
                            key={skill.id}
                            skill={skill}
                            type="offered"
                            onEdit={handleEditSkill}
                            onDelete={handleDeleteSkill}
                        />
                    ))}
                </div>
            </div>

            {/* Skills I Want to Learn */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">Skills I Want to Learn</h3>
                        <p className="text-gray-600">Skills you're looking to acquire</p>
                    </div>
                    <button
                        onClick={() => handleAddSkill('wanted')}
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-pink-300 transition-all duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <span>Add Skill</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {user.skillsWanted.map((skill) => (
                        <SkillCard
                            key={skill.id}
                            skill={skill}
                            type="wanted"
                            onEdit={handleEditSkill}
                            onDelete={handleDeleteSkill}
                        />
                    ))}
                </div>
            </div>

            {/* Add Skill Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title={`Add ${modalType === 'offered' ? 'Skill I Offer' : 'Skill I Want to Learn'}`}
            >
                <form onSubmit={handleSubmitSkill} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Skill Name
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Python Programming"
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Category
                        </label>
                        <input
                            type="text"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            placeholder="e.g., Programming"
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Experience Level
                        </label>
                        <select
                            value={formData.level}
                            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                        >
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                            <option>Expert</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setShowModal(false)}
                            className="flex-1 px-6 py-3 bg-gray-100 border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300"
                        >
                            Add Skill
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
