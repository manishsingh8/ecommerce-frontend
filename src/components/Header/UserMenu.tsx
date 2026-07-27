"use client";

import { User } from "lucide-react";

interface UserMenuProps {
  onClick: () => void;
}

export default function UserMenu({
  onClick,
}: UserMenuProps) {
  return (
    <button
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full border hover:bg-gray-100 transition cursor-pointer"
    >
      <User size={20} />
    </button>
  );
}