import  { useState, useEffect, useMemo } from 'react';
import { Users, AlertTriangle, Zap } from 'lucide-react';
import Card from '../components/common/Card';
import LevelFilter from '../components/common/LevelFilter';
import { mockDepartments } from '../utils/constants';
import { statusChecker, getDisplayUnit } from '../utils/helpers';
import { fetchGeminiSuggestion } from '../services/geminiApi';

const IndicatorsManager = ({ indicators, dispatch, saveIndicators, filterLevel, setFilterLevel }) => {
  const [selectedIndicator, setSelectedIndicator] = useState(null);
  const [actualValue, setActualValue] = useState('');
  const [message, setMessage] = useState('');
  const [suggestionText, setSuggestionText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredIndicators = useMemo(() => {
    if (filterLevel === 'All') return indicators;
    return indicators.filter(i => i.program_level === filterLevel);
  }, [indicators, filterLevel]);

  useEffect(() => {
    if (selectedIndicator) {
      setActualValue(selectedIndicator.actual.toString());
      setSuggestionText('');
    }
  }, [selectedIndicator]);

  const handleUpdate = () => {
    const actual = parseFloat(actualValue);

    if (isNaN(actual) || actual < 0) {
      setMessage('!يرجى إدخال قيمة رقمية صحيحة');
      return;
    }

    const newStatus = statusChecker(selectedIndicator.target, actual);

    dispatch({
      type: 'UPDATE_ACTUAL',
      payload: { id: selectedIndicator.id, actual: actual, status: newStatus }
    });

    const updatedIndicatorList = indicators.map(ind =>
      ind.id === selectedIndicator.id ? { ...ind, actual: actual, status: newStatus } : ind
    );

    saveIndicators(updatedIndicatorList);

    setMessage(`تم تحديث قيمة مؤشر "${selectedIndicator.name_ar}" بنجاح.`);
    setSelectedIndicator(null);
    setActualValue('');
    setSuggestionText('');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleGenerateSuggestion = async () => {
    if (!selectedIndicator || selectedIndicator.status !== 'Needs Improvement') return;

    setIsGenerating(true);
    setSuggestionText('... جاري تحليل البيانات وتوليد التوصية من نموذج الذكاء الاصطناعي');

    const suggestion = await fetchGeminiSuggestion(selectedIndicator);

    setSuggestionText(suggestion);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6 p-6 w-7xl">
      <h1 className="text-3xl! font-extrabold text-gray-800 border-b pb-3 mb-4">إدارة وربط مؤشرات الاعتماد</h1>

      <LevelFilter filterLevel={filterLevel} setFilterLevel={setFilterLevel} />

      {/* Indicator List */}
      <Card title="قائمة مؤشرات الأقسام" icon={Users}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-right">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المؤشر (رقم)</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المستوى</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">القسم</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">المستهدف</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">إجراء</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredIndicators.map((indicator) => (
                <tr key={indicator.id} className="hover:bg-indigo-50 transition duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {indicator.id} - {indicator.name_ar}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    {indicator.program_level === 'UG' ? 'بكالوريوس' : 'دراسات عليا'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {mockDepartments.find(d => d.id === indicator.dept_id)?.name_ar}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {indicator.target} {getDisplayUnit(indicator)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setSelectedIndicator(indicator)}
                      className="text-indigo-600 hover:text-white font-medium p-2 rounded-lg border border-indigo-600 hover:bg-indigo-600 transition duration-200"
                    >
                      إدخال قيمة فعلية
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Update Modal / Form */}
      {selectedIndicator && (
        <Card title={`تحديث مؤشر: ${selectedIndicator.name_ar}`} className="border-2 border-indigo-500">
          <p className="text-gray-600 mb-4 text-sm">أدخل القيمة الفعلية (بالوحدة: {getDisplayUnit(selectedIndicator)}) المحققة لهذا المؤشر:</p>
          <div className="flex flex-col space-y-4">
            <label htmlFor="actualValue" className="block text-sm font-medium text-gray-700">
              القيمة الفعلية المحققة: (المستهدف {selectedIndicator.target} {getDisplayUnit(selectedIndicator)})
            </label>
            <input
              type="number"
              id="actualValue"
              value={actualValue}
              onChange={(e) => setActualValue(e.target.value)}
              min="0"
              className="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-right text-lg"
              placeholder="مثال: 85.5"
            />
            <button
              onClick={handleUpdate}
              className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 transition duration-200 font-bold shadow-md"
            >
              حفظ وتحديث المؤشر
            </button>
          </div>

          {/* Gemini AI Recommendation Feature */}
          {selectedIndicator.status === 'Needs Improvement' && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-lg font-bold text-red-700 mb-3 flex items-center space-x-2 space-x-reverse">
                <AlertTriangle className="w-5 h-5" />
                <span>المؤشر يحتاج تحسين - مساعدة الذكاء الاصطناعي</span>
              </h3>
              <button
                onClick={handleGenerateSuggestion}
                disabled={isGenerating}
                className={`w-full flex items-center justify-center space-x-2 space-x-reverse p-3 rounded-lg font-bold transition duration-200 ${
                  isGenerating ? 'bg-indigo-300 text-indigo-100 cursor-wait' : 'bg-pink-600 text-white hover:bg-pink-700 shadow-md'
                }`}
              >
                <Zap className="w-5 h-5" />
                <span>{isGenerating ? 'جاري التوليد...' : '✨ توصية التحسين السريعة (Gemini)'}</span>
              </button>

              {suggestionText && (
                <div className={`mt-4 p-4 rounded-lg border-2 ${isGenerating ? 'border-indigo-300 bg-indigo-50' : 'border-pink-500 bg-pink-50'}`}>
                  <p className="font-semibold text-gray-800 mb-2">توصية Gemini:</p>
                  <p className="text-sm text-gray-700">{suggestionText}</p>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      {message && (
        <div className={`mt-4 p-3 rounded-lg font-medium text-center ${
          message.includes('بنجاح') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default IndicatorsManager;