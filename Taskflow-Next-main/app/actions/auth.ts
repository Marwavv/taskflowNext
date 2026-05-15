'use server';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (email !== 'admin@taskflow.com' || password !== 'password123') {
    return { error: 'Email ou mot de passe incorrect' };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    'session',
    JSON.stringify({ email, name: 'Admin', role: 'admin' }),
    {
      httpOnly: true,
      secure: false,
      maxAge: 3600,
      path: '/',
    }
  );

  redirect('/dashboard');
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login');
}
