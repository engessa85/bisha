

const Card = ({ title, children, icon: Icon, className = "" }) => (
  <div className={`p-6 bg-white rounded-xl shadow-lg border border-gray-100 transition duration-300 hover:shadow-xl ${className}`}>
    <div className="flex items-center space-x-3 space-x-reverse mb-4 border-b pb-2">
      {Icon && <Icon className="w-6 h-6 text-indigo-600" />}
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
    </div>
    {children}
  </div>
);

export default Card;