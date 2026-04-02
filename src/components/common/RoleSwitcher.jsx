import { useDashboard } from '../../context/DashboardContext';

export default function RoleSwitcher() {
  const { selectedRole, setSelectedRole } = useDashboard();

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600">Role:</span>
      <select
        value={selectedRole}
        onChange={(e) => setSelectedRole(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
      <span className={`text-xs px-2 py-1 rounded-full ${
        selectedRole === 'admin' 
          ? 'bg-purple-100 text-purple-700' 
          : 'bg-blue-100 text-blue-700'
      }`}>
        {selectedRole === 'admin' ? 'Can edit' : 'Read only'}
      </span>
    </div>
  );
}
