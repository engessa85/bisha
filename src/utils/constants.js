export const initialIndicators = [
  // مؤشرات الاعتماد للبرامج الجامعية (البكالوريوس)
  { id: '1.1', name_ar: 'نسبة إنجاز الخطة الاستراتيجية', dept_id: 'CS', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '1.2', name_ar: 'جودة مخرجات التعلم', dept_id: 'MED', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '2.1', name_ar: 'كفاءة أعضاء هيئة التدريس', dept_id: 'LAW', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '3.1', name_ar: 'معدل التوظيف للخريجين', dept_id: 'BUS', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '4.1', name_ar: 'تفاعل القسم مع المجتمع', dept_id: 'ENG', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '4.2', name_ar: 'رضا المستفيدين الداخليين', dept_id: 'NUR', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '4.3', name_ar: 'الإقبال على برامج التطوير', dept_id: 'EDU_HD', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },
  { id: '4.4', name_ar: 'الالتزام بمتطلبات الاعتماد', dept_id: 'SPED', target: 100, actual: 0, status: 'Needs Improvement', program_level: 'UG', unit: '%' },

  // مؤشرات الاعتماد لبرامج الدراسات العليا (ماجستير/دكتوراه)
  { id: '5.1', name_ar: 'متوسط مدة إكمال رسائل الماجستير', dept_id: 'PSY', target: 100, actual: 0, unit: 'شهر', status: 'Needs Improvement', program_level: 'G' },
  { id: '5.2', name_ar: 'نسبة النشر في مجلات مصنفة (Q1/Q2)', dept_id: 'BUS', target: 100, actual: 0, unit: '%', status: 'Needs Improvement', program_level: 'G' },
  { id: '5.3', name_ar: 'نسبة نجاح الطلاب في اختبار القبول', dept_id: 'MED', target: 100, actual: 0, unit: '%', status: 'Needs Improvement', program_level: 'G' },
  { id: '5.4', name_ar: 'رضا جهات التوظيف عن خريجي الدراسات العليا', dept_id: 'ENG', target: 100, actual: 0, unit: '%', status: 'Needs Improvement', program_level: 'G' },
];

export const mockDepartments = [
  // كلية الحاسب وتقنية المعلومات
  { id: 'CS', name_ar: 'علوم الحاسب (كلية الحاسب)' },
  { id: 'IT', name_ar: 'تقنية المعلومات (كلية الحاسب)' },
  // كلية العلوم الإدارية
  { id: 'BUS', name_ar: 'إدارة الأعمال (كلية العلوم الإدارية)' },
  { id: 'ACC', name_ar: 'المحاسبة (كلية العلوم الإدارية)' },
  // كلية الهندسة
  { id: 'ENG', name_ar: 'الهندسة المدنية (كلية الهندسة)' },
  { id: 'MECH', name_ar: 'الهندسة الميكانيكية (كلية الهندسة)' },
  // الكليات الصحية
  { id: 'MED', name_ar: 'الطب البشري (كلية الطب)' },
  { id: 'PHARM', name_ar: 'الصيدلة السريرية (كلية الصيدلة)' },
  { id: 'NUR', name_ar: 'التمريض (كلية التمريض والعلوم الصحية)' },
  // كلية العلوم
  { id: 'MATH', name_ar: 'الرياضيات (كلية العلوم)' },
  { id: 'PHYS', name_ar: 'الفيزياء (كلية العلوم)' },
  // كلية الآداب
  { id: 'ARTS', name_ar: 'اللغة الإنجليزية (كلية الآداب)' },
  { id: 'ARABIC', name_ar: 'اللغة العربية (كلية الآداب)' },
  // كلية الشريعة والقانون
  { id: 'LAW', name_ar: 'القانون (كلية الشريعة والقانون)' },
  { id: 'SHAR', name_ar: 'الشريعة (كلية الشريعة والقانون)' },
  // كلية التربية والتنمية البشرية
  { id: 'EDU_HD', name_ar: 'إدارة التنمية البشرية (كلية التربية والتنمية البشرية)' },
  { id: 'SPED', name_ar: 'التربية الخاصة (كلية التربية والتنمية البشرية)' },
  { id: 'PSY', name_ar: 'علم النفس (كلية التربية والتنمية البشرية)' },
];

export const statusMap = {
  'Achieved': { ar: 'مُنجز', color: 'text-green-600 bg-green-100' },
  'Exceeded': { ar: 'متجاوز', color: 'text-blue-600 bg-blue-100' },
  'Needs Improvement': { ar: 'يحتاج تحسين', color: 'text-red-600 bg-red-100' },
};