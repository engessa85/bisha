import  { useMemo } from 'react';
import { BarChart2, CheckCircle, AlertTriangle, Clock, Users } from 'lucide-react';
import Card from '../components/common/Card';
import LevelFilter from '../components/common/LevelFilter';
import { statusMap, mockDepartments } from '../utils/constants';
import { getDisplayValue } from '../utils/helpers';

const Dashboard = ({ indicators, filterLevel, setFilterLevel }) => {
  const filteredIndicators = useMemo(() => {
    if (filterLevel === 'All') return indicators;
    return indicators.filter(i => i.program_level === filterLevel);
  }, [indicators, filterLevel]);

  const summary = useMemo(() => {
    const total = filteredIndicators.length;
    const achieved = filteredIndicators.filter(i => i.status === 'Achieved' || i.status === 'Exceeded').length;
    const critical = filteredIndicators.filter(i => i.status === 'Needs Improvement').length;
    const achievementRate = total > 0 ? (achieved / total) * 100 : 0;

    return { total, achieved, critical, achievementRate };
  }, [filteredIndicators]);

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl! font-extrabold text-gray-800 border-b pb-3 mb-4">لوحة القيادة - ملخص الاعتماد البرامجي</h1>

      <LevelFilter filterLevel={filterLevel} setFilterLevel={setFilterLevel} />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="إجمالي المؤشرات" icon={BarChart2} className="bg-linear-to-r from-indigo-50 to-white">
          <p className="text-4xl font-extrabold text-indigo-700">{summary.total}</p>
          <p className="text-sm text-gray-500">مؤشرات {filterLevel === 'All' ? 'جميع' : filterLevel === 'UG' ? 'البكالوريوس' : 'الدراسات العليا'} النشطة</p>
        </Card>
        <Card title="مؤشرات مُحققة" icon={CheckCircle} className="bg-linear-to-r from-green-50 to-white">
          <p className="text-4xl font-extrabold text-green-700">{summary.achieved}</p>
          <p className="text-sm text-gray-500">نسبة الإنجاز: {summary.achievementRate.toFixed(1)}%</p>
        </Card>
        <Card title="تحتاج تحسين" icon={AlertTriangle} className="bg-linear-to-r from-red-50 to-white">
          <p className="text-4xl font-extrabold text-red-700">{summary.critical}</p>
          <p className="text-sm text-gray-500">مؤشرات في المنطقة الحرجة</p>
        </Card>
        <Card title="آخر تحديث" icon={Clock} className="bg-linear-to-r from-yellow-50 to-white">
          <p className="text-xl font-bold text-gray-700">منذ 5 دقائق</p>
          <p className="text-sm text-gray-500">آخر عملية مزامنة للبيانات</p>
        </Card>
      </div>

      {/* Detailed Indicators Table */}
      <Card title={`تفاصيل مؤشرات ${filterLevel === 'All' ? 'جميع' : filterLevel === 'UG' ? 'البكالوريوس' : 'الدراسات العليا'} للأقسام`} icon={Users}>
        <div className="overflow-x-auto max-w-[1200px] w-7xl">
          <table className="min-w-full divide-y divide-gray-200 text-right">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المؤشر</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المستوى</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">القسم</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المستهدف</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">الفعلي</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">الحالة</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredIndicators.map((indicator) => {
                const statusInfo = statusMap[indicator.status] || statusMap['Needs Improvement'];
                return (
                  <tr key={indicator.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{indicator.name_ar}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                      {indicator.program_level === 'UG' ? 'بكالوريوس' : 'دراسات عليا'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {mockDepartments.find(d => d.id === indicator.dept_id)?.name_ar || indicator.dept_id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {indicator.target}{indicator.unit || '%'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-semibold">
                      {getDisplayValue(indicator)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusInfo.color}`}>
                        {statusInfo.ar}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;