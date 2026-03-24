"use client";

import { HiUsers, HiUserGroup, HiUserAdd, HiUserRemove } from "react-icons/hi";

export default function UserStatsCards({ stats }) {
  const cards = [
    {
      title: "Total Users",
      value: stats.total,
      icon: HiUsers,
      color: "bg-blue-500",
      textColor: "text-blue-600",
    },
    {
      title: "Admins",
      value: stats.admin,
      icon: HiUserAdd,
      color: "bg-purple-500",
      textColor: "text-purple-600",
    },
    {
      title: "Managers",
      value: stats.manager,
      icon: HiUserGroup,
      color: "bg-green-500",
      textColor: "text-green-600",
    },
    {
      title: "Members",
      value: stats.member,
      icon: HiUserRemove,
      color: "bg-orange-500",
      textColor: "text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card) => (
        <div key={card.title} className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">{card.title}</p>
              <p className={`text-3xl font-bold ${card.textColor}`}>
                {card.value}
              </p>
            </div>
            <div className={`${card.color} rounded-full p-3`}>
              <card.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
