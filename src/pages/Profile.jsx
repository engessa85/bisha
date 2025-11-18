
import { Users } from 'lucide-react';
import Card from '../components/common/Card';

const Profile = ({ userId }) => (
  <div className="space-y-6 p-6 w-7xl">
    <h1 className="text-3xl! font-extrabold text-gray-800 border-b pb-3 mb-4">الملف الشخصي وإعدادات النظام</h1>
    <Card title="معلومات المستخدم" icon={Users}>
      <div className="space-y-3">
        <p className="text-lg font-semibold text-gray-700">هوية المستخدم في النظام (UserId):</p>
        <code className="block bg-gray-100 p-3 rounded-lg text-sm text-indigo-700 break-all text-left rtl:text-right">
          {userId || 'جاري التحميل...'}
        </code>
        <p className="text-sm text-gray-500">هذه الهوية تستخدم لأغراض المصادقة والوصول إلى بياناتك الخاصة في Firestore.</p>
      </div>
    </Card>
  </div>
);

export default Profile;