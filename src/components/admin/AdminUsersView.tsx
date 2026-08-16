import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/AdminService';
import { UserProfile } from '../../types';
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  Globe,
  Calendar,
  Clock,
  Shield,
  Trash2,
  RefreshCw,
  UserCheck,
  Headphones,
  Mic2
} from 'lucide-react';

export const AdminUsersView: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await adminService.getUsers();
      setUsers(data);
    } catch (e) {
      console.warn('Failed to load users:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من رغبتك في حذف هذا الملف؟')) return;
    try {
      await adminService.deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
      if (selectedUser?.id === id) setSelectedUser(null);
    } catch (e: any) {
      alert(e?.message || 'تعذر الحذف');
    }
  };

  const filteredUsers = users.filter((user) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = user.displayName?.toLowerCase().includes(q);
      const matchCountry = user.country?.toLowerCase().includes(q);
      const matchEmail = user.email?.toLowerCase().includes(q);
      if (!matchName && !matchCountry && !matchEmail) return false;
    }
    if (filterType === 'completed' && !user.isProfileCompleted) return false;
    if (filterType === 'incomplete' && user.isProfileCompleted) return false;
    if (filterType === 'listeners' && user.userType !== 'LISTENER') return false;
    if (filterType === 'reciters' && user.userType !== 'RECITER' && user.userType !== 'BOTH') return false;
    return true;
  });

  const completedCount = users.filter((u) => u.isProfileCompleted).length;

  return (
    <div className="space-y-6">
      {/* Header & Stats Cards */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2 font-tajawal">
            <Users className="w-5 h-5 text-[#55BFEA]" />
            <span>إدارة مستخدمي المنصة</span>
          </h2>
          <p className="text-xs text-[#A8C2B3] mt-1">
            متابعة مستخدمي التطبيق، الزوار، واكتمال الملفات الشخصية
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#162B22] border border-[#2B493B] text-xs text-[#E8EFEA] hover:bg-[#1E3B2E] transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>تحديث القائمة</span>
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#12231B] border border-[#234235] p-4 rounded-2xl">
          <span className="text-xs text-[#A8C2B3]">إجمالي المستخدمين المسجلين</span>
          <div className="text-2xl font-bold text-white mt-1">{users.length}</div>
        </div>
        <div className="bg-[#12231B] border border-[#234235] p-4 rounded-2xl">
          <span className="text-xs text-[#A8C2B3]">ملفات شخصية مكتملة</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{completedCount}</div>
        </div>
        <div className="bg-[#12231B] border border-[#234235] p-4 rounded-2xl">
          <span className="text-xs text-[#A8C2B3]">زوار بحسابات غير مكتملة</span>
          <div className="text-2xl font-bold text-[#F2C96B] mt-1">{users.length - completedCount}</div>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-[#12231B] border border-[#234235] p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث بالاسم، الدولة، أو البريد..."
            className="w-full pl-3 pr-9 py-2 rounded-xl bg-[#0A1410] border border-[#234235] text-xs text-white placeholder-[#6E8E7E] focus:outline-hidden focus:border-[#55BFEA]"
          />
          <Search className="w-4 h-4 text-[#6E8E7E] absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'completed', label: 'ملف مكتمل' },
            { id: 'incomplete', label: 'غير مكتمل' },
            { id: 'listeners', label: 'مستمعون' },
            { id: 'reciters', label: 'قراء' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs whitespace-nowrap transition ${
                filterType === tab.id
                  ? 'bg-[#1687C7] text-white font-medium shadow-xs'
                  : 'bg-[#0A1410] text-[#A8C2B3] border border-[#234235] hover:bg-[#162B22]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table / Grid */}
      <div className="bg-[#12231B] border border-[#234235] rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-[#0A1410] border-b border-[#234235] text-[#A8C2B3]">
              <tr>
                <th className="px-4 py-3 font-semibold">المستخدم</th>
                <th className="px-4 py-3 font-semibold">الدولة</th>
                <th className="px-4 py-3 font-semibold">التصنيف</th>
                <th className="px-4 py-3 font-semibold">حالة الملف</th>
                <th className="px-4 py-3 font-semibold">تاريخ الانضمام</th>
                <th className="px-4 py-3 font-semibold">آخر نشاط</th>
                <th className="px-4 py-3 font-semibold text-center">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#234235]/60">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[#162B22]/50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.displayName}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover border border-[#234235]"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#162B22] border border-[#234235] flex items-center justify-center text-[#55BFEA] font-bold text-xs">
                          {user.displayName?.charAt(0) || 'ز'}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-white">{user.displayName}</div>
                        {user.email && (
                          <div className="text-[11px] text-[#A8C2B3] flex items-center gap-1 mt-0.5">
                            <Mail className="w-3 h-3 text-[#6E8E7E]" />
                            <span>{user.email}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-[#A8C2B3]">
                    <span className="flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-[#6E8E7E]" />
                      <span>{user.country || 'غير محدد'}</span>
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    {user.userType === 'RECITER' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#1687C7]/20 text-[#55BFEA] border border-[#1687C7]/30">
                        <Mic2 className="w-3 h-3" />
                        <span>قارئ</span>
                      </span>
                    ) : user.userType === 'BOTH' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/20 text-[#F2C96B] border border-amber-500/30">
                        <span>قارئ ومستمع</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#234235] text-[#A8C2B3] border border-[#2B493B]">
                        <Headphones className="w-3 h-3" />
                        <span>مستمع</span>
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    {user.isProfileCompleted ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>مكتمل</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#F2C96B]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>غير مكتمل (زائر)</span>
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-[#A8C2B3]">
                    {new Date(user.createdAt).toLocaleDateString('ar-EG')}
                  </td>

                  <td className="px-4 py-3 text-[#A8C2B3]">
                    {user.lastActiveAt ? new Date(user.lastActiveAt).toLocaleDateString('ar-EG') : '-'}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition"
                      title="حذف المستخدم"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#A8C2B3]">
                    لا يوجد مستخدمون يطابقون معايير البحث
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
