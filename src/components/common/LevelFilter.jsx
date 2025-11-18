
import { BookOpen, GraduationCap, Users } from 'lucide-react';

const filterOptions = [
  { value: 'All', label: 'كل البرامج', icon: BookOpen },
  { value: 'UG', label: 'البكالوريوس', icon: GraduationCap },
  { value: 'G', label: 'الدراسات العليا', icon: Users },
];

const LevelFilter = ({ filterLevel, setFilterLevel }) => (
  <div className="flex justify-center space-x-4 space-x-reverse bg-white p-3 rounded-xl shadow-inner border border-gray-200 mb-6">
    {filterOptions.map(option => (
      <button
        key={option.value}
        onClick={() => setFilterLevel(option.value)}
        className={`flex items-center gap-2 mx-2 p-3 rounded-lg transition duration-200 text-sm font-semibold ${
          filterLevel === option.value
            ? 'bg-amber-300 text-black shadow-md'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <option.icon className="w-4 h-4" />
        <span>{option.label}</span>
      </button>
    ))}
  </div>
);


export default LevelFilter;