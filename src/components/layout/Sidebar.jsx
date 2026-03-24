"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiHome,
  HiFolder,
  HiChartBar,
  HiUserGroup,
  HiCog,
  HiLogout,
} from "react-icons/hi";
import { useAuth } from "../../hooks/useAuth";

const navigation = {
  admin: [
    { name: "Dashboard", href: "/admin", icon: HiHome },
    { name: "Projects", href: "/projects", icon: HiFolder },
    { name: "Users", href: "/users", icon: HiUserGroup },
    { name: "All Task", href: "/tasks", icon: HiChartBar },
  ],
  manager: [
    { name: "Dashboard", href: "/manager", icon: HiHome },
    { name: "Projects", href: "/projects", icon: HiFolder },
  ],
  member: [
    { name: "Dashboard", href: "/member", icon: HiHome },
    { name: "My Tasks", href: "/tasks", icon: HiFolder },
  ],
};

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const navItems = navigation[user?.role] || navigation.member;

  return (
    <>
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}
      >
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white h-screen">
          <SidebarContent
            navItems={navItems}
            pathname={pathname}
            logout={logout}
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <SidebarContent
          navItems={navItems}
          pathname={pathname}
          logout={logout}
        />
      </div>
    </>
  );
}

function SidebarContent({ navItems, pathname, logout }) {
  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-2xl font-bold text-primary-600">VistaFlow</h1>
        </div>

        <nav className="mt-5 flex-1 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  isActive
                    ? "bg-primary-100 text-primary-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-6 w-6 ${
                    isActive
                      ? "text-primary-600"
                      : "text-gray-400 group-hover:text-gray-500"
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
        <button onClick={logout} className="flex-shrink-0 w-full group block">
          <div className="flex items-center">
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                Sign out
              </p>
            </div>
            <HiLogout className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </button>
      </div>
    </div>
  );
}
