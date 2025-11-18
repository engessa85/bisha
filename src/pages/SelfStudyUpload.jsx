import  { useState } from 'react';
import { UploadCloud, BookOpen, Zap } from 'lucide-react';
import Card from '../components/common/Card';
import { mockDepartments } from '../utils/constants';
import { fetchGeminiSummary } from '../services/geminiApi';

const SelfStudyUpload = () => {
  const [department, setDepartment] = useState('');
  const [file, setFile] = useState(null);
  const [submissionType, setSubmissionType] = useState('full');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setSummaryText('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!department || !file) {
      setMessage('!يرجى اختيار القسم وتحميل ملف الدراسة الذاتية');
      return;
    }

    setIsUploading(true);
    setMessage(`جاري رفع الملف: ${file.name}...`);
    setSummaryText('');

    setTimeout(() => {
      setIsUploading(false);
      setMessage(`✅ تم رفع الدراسة الذاتية للقسم بنجاح: ${department} - (${file.name})`);
    }, 2500);
  };
  
  const handleGenerateSummary = async () => {
    if (!department) {
      setMessage('!يرجى اختيار القسم أولاً لتوليد الملخص');
      return;
    }
    
    setIsSummarizing(true);
    setSummaryText('... جاري محاكاة تحليل التقرير وتوليد الملخص التنفيذي');
    
    const summary = await fetchGeminiSummary(department, submissionType);
    
    setSummaryText(summary);
    setIsSummarizing(false);
  };

  return (
    <div className="space-y-6 p-6 w-7xl">
      <h1 className="text-3xl! font-extrabold text-gray-800 border-b pb-3 mb-4">رفع الدراسة الذاتية للبرنامج</h1>

      <Card title="بيانات الرفع" icon={UploadCloud} className="max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6 text-right">
          {/* Department Selection */}
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
              القسم العلمي:
            </label>
            <select
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-right"
              required
            >
              <option value="">-- اختر القسم --</option>
              {mockDepartments.map(dept => (
                <option key={dept.id} value={dept.name_ar}>{dept.name_ar}</option>
              ))}
            </select>
          </div>

          {/* Submission Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع الدراسة/التقرير:
            </label>
            <div className="flex space-x-4 space-x-reverse justify-start">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="submissionType"
                  value="full"
                  checked={submissionType === 'full'}
                  onChange={() => setSubmissionType('full')}
                  className="form-radio text-indigo-600 w-4 h-4"
                />
                <span className="mr-2 text-gray-700">دراسة ذاتية كاملة</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="submissionType"
                  value="followUp"
                  checked={submissionType === 'followUp'}
                  onChange={() => setSubmissionType('followUp')}
                  className="form-radio text-indigo-600 w-4 h-4"
                />
                <span className="mr-2 text-gray-700">تقرير متابعة/تحسين</span>
              </label>
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700 mb-2">
              ملف الدراسة (PDF, DOCX):
            </label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition duration-200">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-8 h-8 mb-3 text-gray-400" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold text-indigo-600">انقر للتحميل</span> أو اسحب وأفلت الملف هنا
                  </p>
                  <p className="text-xs text-gray-500">{file ? file.name : 'لا يوجد ملف مختار حاليًا'}</p>
                </div>
                <input id="file-upload" type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
              </label>
            </div>
          </div>

          {/* Submission Button */}
          <button
            type="submit"
            disabled={isUploading || !department || !file}
            className={`w-full p-4 rounded-lg font-bold text-white transition duration-200 shadow-lg ${
              isUploading
                ? 'bg-gray-400! cursor-not-allowed'
                : 'bg-green-600! hover:bg-green-700!'
            }`}
          >
            {isUploading ? 'جاري الرفع...' : 'تأكيد رفع الدراسة الذاتية'}
          </button>
        </form>

        {message && (
          <div className={`mt-4 p-3 rounded-lg font-medium text-center ${
            message.includes('بنجاح') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}
        
        {/* Gemini Summary Feature */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h3 className="text-lg font-bold text-indigo-700 mb-3 flex items-center space-x-2 space-x-reverse">
            <BookOpen className="w-5 h-5" />
            <span>مراجعة وتقييم بالذكاء الاصطناعي</span>
          </h3>
          <button
            onClick={handleGenerateSummary}
            disabled={isSummarizing || !department}
            className={`w-full flex items-center justify-center space-x-2 space-x-reverse p-3 rounded-lg font-bold transition duration-200 ${
              isSummarizing || !department ? 'bg-gray-300! text-gray-600 cursor-wait' : 'bg-indigo-600! text-white hover:bg-indigo-700! shadow-md'
            }`}
          >
            <Zap className="w-5 h-5" />
            <span>{isSummarizing ? 'جاري التلخيص...' : '✨ توليد الملخص التنفيذي (Gemini)'}</span>
          </button>
          
          {summaryText && (
            <div className={`mt-4 p-4 rounded-lg border-2 ${isSummarizing ? 'border-gray-300 bg-gray-50' : 'border-indigo-500 bg-indigo-50'}`}>
              <p className="font-semibold text-gray-800 mb-2">الملخص التنفيذي (Gemini):</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{summaryText}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default SelfStudyUpload;