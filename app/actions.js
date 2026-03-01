'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(username, password) {
  // For this minimal demo, accept any non-empty username and password
  if (username && password) {
    const cookieStore = cookies();
    // Set a cookie that expires in 1 hour
    cookieStore.set('auth', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60,
      path: '/',
    });
    return true;
  }
  return false;
}

export async function logout() {
  const cookieStore = cookies();
  cookieStore.delete('auth');
  redirect('/login');
}

export async function checkAuth() {
  const cookieStore = cookies();
  const authCookie = cookieStore.get('auth');
  return !!authCookie;
}
