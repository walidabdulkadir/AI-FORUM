import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Ask Question",
      path: "/questions/ask",
      icon: PlusCircle,
    },
    {
      title: "My Questions",
      path: "/my-questions",
      icon: MessageSquare,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-4">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-600 hover:bg-orange-50 hover:text-orange-500"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;