export default function SkillCard({ skill, onEdit, onDelete, type }) {
    const colorMap = {
        offered: {
            bg: 'bg-indigo-100',
            text: 'text-indigo-700',
            border: 'border-indigo-200',
            hoverBorder: 'hover:border-indigo-400'
        },
        wanted: {
            bg: 'bg-pink-100',
            text: 'text-pink-700',
            border: 'border-pink-200',
            hoverBorder: 'hover:border-pink-400'
        }
    };

    const levelColors = {
        Beginner: 'bg-green-100 text-green-700 border-green-200',
        Intermediate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        Advanced: 'bg-orange-100 text-orange-700 border-orange-200',
        Expert: 'bg-red-100 text-red-700 border-red-200'
    };

    const colors = colorMap[type];

    return (
        <div className={`bg-white rounded-2xl p-6 border-2 ${colors.border} ${colors.hoverBorder} hover:shadow-xl transition-all duration-300 group`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{skill.name}</h4>
                    <p className="text-sm text-gray-600 mb-4 font-medium">{skill.category}</p>
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold border ${levelColors[skill.level]}`}>
                        {skill.level}
                    </span>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onEdit(skill)}
                        className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(skill)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
