import {
  Users,
  Settings,
  Briefcase,
  FileText,
  Home,
  UserCheck,
  User,
  PlusCircle,
  ClipboardList,
  LogOut,
  Search,
  FileUp,
  UserCog,
} from "lucide-react";

export type RouteItem = { name: string; path: string };
export interface LinkTypes {
  name: string;
  path: string;
  Icon: React.ElementType; // lucide-react icon component
}

export const AdminLinks: LinkTypes[] = [
  { name: "Dashboard", path: "/admin/dashboard", Icon: Home },
  { name: "Manage Users", path: "/admin/users", Icon: Users },
  { name: "Manage Employers", path: "/admin/employers", Icon: UserCheck },
  { name: "Manage Jobs", path: "/admin/jobs", Icon: Briefcase },
  {
    name: "Review Applications",
    path: "/admin/applications",
    Icon: ClipboardList,
  },
  { name: "Site Settings", path: "/admin/settings", Icon: Settings },
  { name: "Logs & Reports", path: "/admin/logs", Icon: FileText },
  { name: "Profile", path: "/admin/profile", Icon: UserCog },
  { name: "Logout", path: "/logout", Icon: LogOut },
];

export const UserLinks: LinkTypes[] = [
  { name: "Home", path: "/", Icon: Home },
  { name: "Search Jobs", path: "/jobs", Icon: Search },
  { name: "My Applications", path: "/user/applications", Icon: ClipboardList },
  { name: "Upload Resume", path: "/user/upload-resume", Icon: FileUp },
  { name: "Profile", path: "/user/profile", Icon: User },
  { name: "Settings", path: "/user/settings", Icon: Settings },
  { name: "Logout", path: "/logout", Icon: LogOut },
];
export const EmployerLinks: LinkTypes[] = [
  { name: "Dashboard", path: "/Homescreen", Icon: Home },
  { name: "Post New Job", path: "/manage-jobs/new", Icon: PlusCircle },
  { name: "Manage Jobs", path: "/manage-jobs", Icon: Briefcase },
  {
    name: "Review Applications",
    path: "/JobApplication",
    Icon: ClipboardList,
  },
  { name: "Company Profile", path: "/account", Icon: UserCog },
  { name: "Settings", path: "/settings", Icon: Settings },
  { name: "Logout", path: "/logout", Icon: LogOut },
];
