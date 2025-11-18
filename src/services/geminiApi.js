// Gemini API Configuration
const GEMINI_API_KEY = "";
const GEMINI_MODEL = "gemini-2.5-flash-preview-09-2025";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

export const fetchGeminiSuggestion = async (indicator) => {
  const unit = indicator.unit || '%';
  const statusAr = indicator.status === 'Needs Improvement' ? 'يحتاج تحسين' : 'مُنجز';

  const systemPrompt = "أنت خبير جودة واعتماد أكاديمي. مهمتك هي تحليل مؤشر أداء معين وحالته، وتقديم توصية واحدة وموجزة وذكية لتحسين الأداء. يجب أن تركز التوصية على الإجراءات القابلة للتطبيق ولا تزيد عن جملتين.";
  const userQuery = `المؤشر هو: "${indicator.name_ar}". المستوى المستهدف: ${indicator.target} ${unit}. القيمة الفعلية الحالية: ${indicator.actual} ${unit}. الحالة: ${statusAr}. ما هي توصية التحسين الرئيسية؟`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  };

  let retries = 0;
  const maxRetries = 3;

  while (retries < maxRetries) {
    try {
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (response.status === 429 && retries < maxRetries - 1) {
          const delay = Math.pow(2, retries) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          retries++;
          continue;
        }
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "تعذر توليد التوصية.";
      return text.trim();
    } catch (error) {
      console.error("Gemini API Error:", error);
      retries++;
      if (retries === maxRetries) {
        return "حدث خطأ أثناء التواصل مع نموذج الذكاء الاصطناعي.";
      }
    }
  }
};

export const fetchGeminiSummary = async (department, submissionType) => {
  const submissionText = submissionType === 'full' ? 'دراسة ذاتية شاملة' : 'تقرير متابعة/تحسين';
  const systemPrompt = "أنت مساعد ذكاء اصطناعي متخصص في تحليل تقارير الاعتماد. مهمتك هي محاكاة تحليل دراسة ذاتية لبرنامج جامعي وتقديم ملخص تنفيذي موجز، مع التركيز على نقطة قوة واحدة وأهم مجال واحد للتحسين في سطرين.";
  const userQuery = `القسم: ${department}. نوع التقرير: ${submissionText}. قم بتوليد ملخص تنفيذي موجز لهذا التقرير محاكاةً لتحليله.`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  };

  let retries = 0;
  const maxRetries = 3;

  while (retries < maxRetries) {
    try {
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (response.status === 429 && retries < maxRetries - 1) {
          const delay = Math.pow(2, retries) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          retries++;
          continue;
        }
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "تعذر توليد الملخص.";
      return text.trim();
    } catch (error) {
      console.error("Gemini API Error:", error);
      retries++;
      if (retries === maxRetries) {
        return "حدث خطأ أثناء التواصل مع نموذج الذكاء الاصطناعي.";
      }
    }
  }
};