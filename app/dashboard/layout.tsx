import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { redirect } from "next/navigation";

// app/dashboard/layout.tsx
export default async function  DashboardLayout({ children }: any) {

  const cookie = await cookies();
  const token  = cookie.get('token')?.value;
  
  if(!token){
    redirect('/login')
  }
  try {
      const user  =  verifyToken(token) as any;
  } catch (error) {
    redirect('/login')
  }




  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl font-bold">Dashboard</h2>
      </aside>
      <main className="flex-1 bg-gray-100 p-6">
        {children}
      </main>
    </div>
  );
}
