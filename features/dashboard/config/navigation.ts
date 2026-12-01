
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Book,
  CalendarCheck,
  ClipboardList,
  UserCog,
  CalendarDays,
  History,
  Settings,
} from "lucide-react";

export const navigationItems = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Academic Management",
    items: [
      {
        title: "Students",
        url: "/students",
        icon: Users,
      },
      {
        title: "Teachers",
        url: "/teachers",
        icon: GraduationCap,
      },
      {
        title: "Classes & Sections",
        url: "/classes",
        icon: BookOpen,
      },
      {
        title: "Subjects",
        url: "/subjects",
        icon: Book,
      },
      {
        title: "Attendance",
        url: "/attendance",
        icon: CalendarCheck,
      },
      {
        title: "Examinations & Results",
        url: "/examinations",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        title: "User Management",
        url: "/users",
        icon: UserCog,
      },
      {
        title: "Academic Years",
        url: "/academic-years",
        icon: CalendarDays,
      },
      {
        title: "Audit Logs",
        url: "/audit-logs",
        icon: History,
      },
    ],
  },
  {
    title: "Preferences",
    items: [
      {
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
];
