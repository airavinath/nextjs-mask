'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { logout } from './actions';

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated by looking for the auth cookie
    const authCookie = document.cookie.split('; ').find(row => row.startsWith('auth='));
    if (!authCookie) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold">Welcome to the Home Page</h1>
      <p className="text-gray-600">
        You have successfully logged in! This is a minimal home page.
      </p>
      <div className="space-y-4">
        <p className="text-sm text-gray-500">
          This is a very minimal implementation of a protected page.
        </p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
