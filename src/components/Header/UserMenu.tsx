"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { useMe } from "@/hooks/useMe";

interface UserMenuProps {
  onClick: () => void;
}

export default function UserMenu({
  onClick,
}: UserMenuProps) {
  const { data } = useMe();

  const avatar = data?.me?.avatar;

  return (
    <button
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border bg-white transition hover:bg-gray-100 cursor-pointer"
    >
      {avatar ? (
        <Image
          src={avatar}
          alt={data.me.name}
          width={40}
          height={40}
          className="h-full w-full object-cover"
        />
      ) : (
        <User size={20} />
      )}
    </button>
  );
}