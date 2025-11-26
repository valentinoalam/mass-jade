import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';

export default async function ItikafHome() {
  const user = await getCurrentUser();
 
  if (user) {
    if (user.role === "admin") {
      redirect('/itikaf/dashboard');
    } else {
      redirect('/itikaf/profile');
    }
  } else {
    redirect('/itikaf/auth');
  }
}

