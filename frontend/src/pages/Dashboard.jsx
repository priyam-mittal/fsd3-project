import { Suspense, use } from "react";
import { Users, GraduationCap, Database } from "lucide-react";
import { Link } from "react-router";
import { getStudents } from "../services/student.service";

const studentsPromise = getStudents();

function DashboardContent({ studentsPromise }) {
  const students = use(studentsPromise);

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Branches",
      value: new Set(students.map((s) => s.branch)).size,
      icon: GraduationCap,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Database",
      value: "Connected",
      icon: Database,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="mt-1 text-slate-500">
          Welcome to Student Management System.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-800">
                    {stat.value}
                  </h2>
                </div>
                <div className={`rounded-xl p-4 ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>
        <p className="mt-2 text-sm text-slate-500">
          Manage student records from here.
        </p>
        <Link
          to="/students"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Manage Students
        </Link>
      </div>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 h-8 w-48 rounded bg-slate-200" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-32 rounded-xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent studentsPromise={studentsPromise} />
    </Suspense>
  );
}

export default Dashboard;