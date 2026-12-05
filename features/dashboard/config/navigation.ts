
// ADMIN NAVIGATION
export const adminNavigationItems = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/admin/dashboard",
        icon: "layout-dashboard",
      },
    ],
  },
  {
    title: "Academic Management",
    items: [
      { title: "Students", url: "/students", icon: "users" },
      { title: "Teachers", url: "/teachers", icon: "graduation-cap" },
      { title: "Classes & Sections", url: "/classes", icon: "book-open" },
      { title: "Subjects", url: "/subjects", icon: "book" },
      { title: "Attendance", url: "/attendance", icon: "calendar-check" },
      {
        title: "Examinations & Results",
        url: "/examinations",
        icon: "clipboard-list",
      },
    ],
  },
  {
    title: "Administration",
    items: [
      { title: "User Management", url: "/users", icon: "user-cog" },
      { title: "Academic Years", url: "/academic-years", icon: "calendar-days" },
      { title: "Audit Logs", url: "/audit-logs", icon: "history" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { title: "Settings", url: "/settings", icon: "settings" },
    ],
  },
];

// TEACHER NAVIGATION
export const teacherNavigationItems = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/teacher/dashboard",
        icon: "layout-dashboard",
      },
    ],
  },
  {
    title: "Academic",
    items: [
      { title: "My Classes", url: "/teacher/classes", icon: "book-open" },
      { title: "Students", url: "/teacher/students", icon: "users" },
      { title: "Attendance", url: "/teacher/attendance", icon: "calendar-check" },
      {
        title: "Examinations & Results",
        url: "/teacher/examinations",
        icon: "clipboard-list",
      },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "My Profile", url: "/teacher/profile", icon: "user-cog" },
      { title: "Settings", url: "/teacher/settings", icon: "settings" },
    ],
  },
];

// STUDENT NAVIGATION
export const studentNavigationItems = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/student/dashboard",
        icon: "layout-dashboard",
      },
    ],
  },
  {
    title: "Academics",
    items: [
      { title: "My Subjects", url: "/student/subjects", icon: "book" },
      { title: "Attendance", url: "/student/attendance", icon: "calendar-check" },
      { title: "Timetable", url: "/student/timetable", icon: "calendar-days" },
      { title: "Examinations", url: "/student/examinations", icon: "clipboard-list" },
      { title: "Results", url: "/student/results", icon: "graduation-cap" },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "My Profile", url: "/student/profile", icon: "user-cog" },
      { title: "Settings", url: "/student/settings", icon: "settings" },
    ],
  },
];
