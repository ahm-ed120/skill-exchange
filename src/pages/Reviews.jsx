import { useState } from 'react';
import { reviews, users } from '../data';
import ReviewCard from '../components/ReviewCard';
import Modal from '../components/Modal';

export default function Reviews() {
    const [activeTab, setActiveTab] = useState('received'); // 'received' or 'given'
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        user: '',
        skill: '',
        rating: 5,
        comment: ''
    });

    const receivedReviews = reviews.filter((r) => r.type === 'received');
    const givenReviews = reviews.filter((r) => r.type === 'given');

    const averageRating = receivedReviews.length > 0
        ? (receivedReviews.reduce((acc, r) => acc + r.rating, 0) / receivedReviews.length).toFixed(1)
        : 0;

    const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: receivedReviews.filter((r) => r.rating === rating).length,
        percentage: receivedReviews.length > 0
            ? (receivedReviews.filter((r) => r.rating === rating).length / receivedReviews.length) * 100
            : 0
    }));

    const handleSubmitReview = (e) => {
        e.preventDefault();
        alert('Review submitted successfully!');
        setShowModal(false);
        setFormData({ user: '', skill: '', rating: 5, comment: '' });
    };

    return (
        <div className="p-8 space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Reviews & Ratings</h2>
                    <p className="text-gray-600 text-lg">Your feedback from the community</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>Write Review</span>
                </button>
            </div>

            {/* Rating Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Overall Rating */}
                <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 shadow-lg text-center">
                    <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-5xl font-bold mb-6 shadow-xl shadow-indigo-200">
                        {averageRating}
                    </div>
                    <div className="flex items-center justify-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={`w-6 h-6 ${i < Math.floor(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                                    }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-gray-600 font-medium">Based on {receivedReviews.length} reviews</p>
                </div>

                {/* Rating Distribution */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-8 border-2 border-gray-200 shadow-lg">
                    <h3 className="font-bold text-gray-900 text-lg mb-6">Rating Distribution</h3>
                    <div className="space-y-3">
                        {ratingDistribution.map((item) => (
                            <div key={item.rating} className="flex items-center gap-4">
                                <span className="text-sm text-gray-600 w-12 font-bold">{item.rating} ★</span>
                                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                                    <div
                                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300"
                                        style={{ width: `${item.percentage}%` }}
                                    ></div>
                                </div>
                                <span className="text-sm text-gray-500 w-12 text-right font-medium">{item.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b-2 border-gray-200">
                <div className="flex gap-8">
                    <button
                        onClick={() => setActiveTab('received')}
                        className={`pb-4 px-2 font-bold transition-all relative ${activeTab === 'received'
                                ? 'text-indigo-600'
                                : 'text-gray-500 hover:text-gray-900'
                            }`}
                    >
                        Received Reviews ({receivedReviews.length})
                        {activeTab === 'received' && (
                            <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-indigo-600"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('given')}
                        className={`pb-4 px-2 font-bold transition-all relative ${activeTab === 'given'
                                ? 'text-indigo-600'
                                : 'text-gray-500 hover:text-gray-900'
                            }`}
                    >
                        Given Reviews ({givenReviews.length})
                        {activeTab === 'given' && (
                            <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-indigo-600"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
                {(activeTab === 'received' ? receivedReviews : givenReviews).map((review) => (
                    <ReviewCard key={review.id} review={review} />
                ))}

                {((activeTab === 'received' && receivedReviews.length === 0) ||
                    (activeTab === 'given' && givenReviews.length === 0)) && (
                        <div className="bg-white rounded-2xl border-2 border-gray-200 text-center py-16 shadow-lg">
                            <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                            <p className="text-gray-600 text-lg mb-2 font-medium">
                                {activeTab === 'received' ? 'No reviews received yet' : 'No reviews given yet'}
                            </p>
                            <p className="text-gray-500 text-sm">Start exchanging skills to receive feedback</p>
                        </div>
                    )}
            </div>

            {/* Write Review Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Write a Review"
            >
                <form onSubmit={handleSubmitReview} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Select User
                        </label>
                        <select
                            value={formData.user}
                            onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                            required
                        >
                            <option value="">Choose a user...</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Skill Exchanged
                        </label>
                        <input
                            type="text"
                            value={formData.skill}
                            onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
                            placeholder="e.g., Python Programming"
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Rating
                        </label>
                        <div className="flex items-center gap-3">
                            {[1, 2, 3, 4, 5].map((rating) => (
                                <button
                                    key={rating}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, rating })}
                                    className="transition-all transform hover:scale-110"
                                >
                                    <svg
                                        className={`w-10 h-10 ${rating <= formData.rating ? 'text-yellow-400' : 'text-gray-300'
                                            }`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Your Review
                        </label>
                        <textarea
                            value={formData.comment}
                            onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                            placeholder="Share your experience..."
                            rows="4"
                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none"
                            required
                        />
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
                            Submit Review
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
