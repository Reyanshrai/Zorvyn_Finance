import RoleSwitcher from '../common/RoleSwitcher';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Finance Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your finances effectively</p>
        </div>
        <RoleSwitcher />
      </div>
    </header>
  );
}
