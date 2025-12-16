export default function ReviewCard({ review }) {
    return (
        <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start space-x-4">
                <img
                    src={review.reviewer.avatar}
                    alt={review.reviewer.name}
                    className="w-14 h-14 rounded-xl border-2 border-gray-200 shadow-md"
                />
                <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">{review.reviewer.name}</h4>
                            <p className="text-sm text-gray-600 font-medium">{review.date}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                                        }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-bold border border-indigo-200">
                            {review.skillExchanged}
                        </span>
                        <span className="px-3 py-1.5 bg-gray-100 border-2 border-gray-200 text-gray-700 rounded-lg text-sm font-bold">
                            {review.type === 'received' ? 'Received' : 'Given'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
