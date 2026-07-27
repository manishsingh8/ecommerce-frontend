"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { User, Mail, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/useMe";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/slices/authSlice";

interface UserDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserDrawer({
  open,
  onOpenChange,
}: UserDrawerProps) {
  const router = useRouter();

  const { data, loading, error } = useMe();

  const user = data?.me;
  const dispatch = useDispatch();

  const handleLogout = () => {
  dispatch(logout());
  localStorage.removeItem("token");
  sessionStorage.removeItem("otpEmail");
  router.push("/login");
};

  const handleProfile = () => {
    onOpenChange(false);
    router.push("/profile");
  };

  const handleOrders = () => {
    onOpenChange(false);
    router.push("/orders");
  };


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-80">
        <SheetHeader>
          <SheetTitle>My Profile</SheetTitle>
        </SheetHeader>

        {loading ? (
          <div className="mt-10 text-center">Loading...</div>
        ) : error ? (
          <div className="mt-10 text-center text-red-500">
            Failed to load profile
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-col items-center">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
                  <User size={35} />
                </div>
              )}

              <h2 className="mt-4 text-lg font-semibold">
                {user?.name}
              </h2>

              <p className="text-sm text-gray-500">
                {user?.email}
              </p>

              {user?.phone && (
                <p className="mt-1 text-sm text-gray-500">
                  {user.phone}
                </p>
              )}
            </div>

            <div className="mt-10 space-y-3">
              <button
                onClick={handleProfile}
                className="flex w-full items-center gap-3 rounded-md p-3 hover:bg-gray-100 cursor-pointer"
              >
                <User size={18} />
                My Profile
              </button>

              <button
                onClick={handleOrders}
                className="flex w-full items-center gap-3 rounded-md p-3 hover:bg-gray-100 cursor-pointer"
              >
                <Mail size={18} />
                Orders
              </button>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-md p-3 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}