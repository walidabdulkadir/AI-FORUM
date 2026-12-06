import { MessageSquare, Bell, LogOut } from "lucide-react";
function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <MessageSquare className="text-orange-500" size={28} />
        <h1 className="text-xl font-bold text-gray-800">
          Evangadi Forum
        </h1>
      </div>
      <div className="flex items-center gap-5">
        <Bell className="text-gray-600" />
        <button className="flex items-center gap-2 text-gray-600">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}
export default Navbar;