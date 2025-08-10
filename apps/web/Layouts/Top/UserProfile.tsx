"use client";
import React, { use, useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext"; // use the hook
import Link from "next/link";
import { useToast } from "../../components/Toast";
import { useRouter } from "next/navigation";

const AdminRoute = [
  { name: "admin", path: "/admin/setting" },
  { name: "Post", path: "/admin/post" },
  { name: "Logout", path: null },
];
const UserRoute = [
  { name: "user", path: "/user/setting" },
  { name: "Post", path: "/user/post" },
  { name: "Logout", path: null },
];
const EmployerRoute = [
  { name: "employer", path: "/employer/setting" },
  { name: "Post", path: "/employer/post" },
  { name: "Logout", path: null },
];

type RouteItem = { name: string; path: string | null };

const UserProfile = () => {
  const [show, setShow] = useState(false);
  const [currentUserRoutes, setCurrentUserRoutes] = useState<RouteItem[]>([]);
  const { user, isAuthenticated, logout } = useAuth();
  const toast = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    if (user.role.toLowerCase() === "admin") {
      setCurrentUserRoutes(AdminRoute);
    } else if (user.role.toLowerCase() === "user") {
      setCurrentUserRoutes(UserRoute);
    } else {
      setCurrentUserRoutes(EmployerRoute);
    }
  }, [user]);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "H";

  useEffect(() => {
    if (!isAuthenticated || !user) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = async () => {
    try {
      await logout(); // calls context logout function
      toast.success("User logged out successfully!");
    } catch {
      toast.error("Logout failed");
    }
  };

  if (!isAuthenticated || !user) return <div>Loading...</div>;

  return (
    <div>
      <div className="relative">
        <div
          onClick={() => setShow(!show)}
          className="flex justify-center items-center w-8 h-8 rounded-full font-normal text-xs text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-brand-600 to-brand-400 border-2 border-brand-600 cursor-pointer"
        >
          {initials}
        </div>

        {show && (
          <div className="absolute top-14 w-[200px] bg-light-50 border border-border-50 -left-42 p-2 flex flex-col justify-start items-start space-y-2 rounded-md">
            {currentUserRoutes.map((item) => (
              <div
                key={item.name}
                className="hover:bg-light-200 w-full p-2 cursor-pointer pb-1 border-b border-border-50"
              >
                {item.name === "Logout" ? (
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-error-400 hover:text-error-600 duration-500 cursor-pointer capitalize text-sm"
                  >
                    {item.name}
                  </button>
                ) : (
                  <Link
                    href={item.path!}
                    className="text-text-dark-800 hover:text-text-dark-900 duration-500 cursor-pointer capitalize text-sm"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
