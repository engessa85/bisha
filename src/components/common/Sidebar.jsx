import { BarChart2, Users, UploadCloud, FileText } from "lucide-react";

import logo from "../../assets/logo.jpg";

const Sidebar = ({ activePage, setPage }) => {
  const navItems = [
    { id: "dashboard", name_ar: "لوحة القيادة", icon: BarChart2 },
    { id: "indicators", name_ar: "إدارة المؤشرات", icon: Users },
    { id: "selfStudy", name_ar: "رفع الدراسة الذاتية", icon: UploadCloud },
    { id: "profile", name_ar: "الملف الشخصي", icon: FileText },
  ];

  const handleClick = (pageId, event) => {
    event.preventDefault();
    event.stopPropagation();
    setPage(pageId);
  };

  return (
    <div className="h-full w-64 bg-indigo-800! text-white p-6 shadow-2xl flex flex-col fixed right-0 top-0 bottom-0 z-50">
      <div className="flex flex-row gap-2 items-center mb-8">
        <div>
          <img src={logo} alt="logo" className="w-12 h-12 rounded-full object-cover" />
        </div>
        <div className="text-1xl font-bold">
          مؤشر (جامعة بيشة)
        </div>
        
      </div>
      <nav className="grow">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={(e) => handleClick(item.id, e)}
            className={`w-full flex items-center space-x-3 space-x-reverse p-3 my-2 rounded-lg transition duration-200 text-right ${
              activePage === item.id
                ? "bg-indigo-600! text-white font-semibold shadow-md"
                : "bg-indigo-700! text-indigo-100"
            }`}
            type="button"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name_ar}</span>
          </button>
        ))}
      </nav>
      <div className="text-xs text-indigo-400 pt-4 border-t border-indigo-600">
        <p>عمادة التطوير والجودة</p>
        <p>إصدار 1.0.0</p>
      </div>
    </div>
  );
};

export default Sidebar;
