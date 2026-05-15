'use server';

import { revalidatePath } from 'next/cache';

export async function addProject(formData: FormData) {
  const name = formData.get('name');
  const color = formData.get('color');

  await fetch('http://localhost:3000/api/projects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, color }),
  });

  revalidatePath('/dashboard');
}

export async function renameProject(formData: FormData) {
  const id = formData.get('id');
  const newName = formData.get('newName') as string;

  if (!newName || !newName.trim()) return;

  const res = await fetch(`http://localhost:3000/api/projects/${id}`);
  const project = await res.json();

  await fetch(`http://localhost:3000/api/projects/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: newName, color: project.color }),
  });

  revalidatePath('/dashboard');
}

export async function deleteProject(formData: FormData) {
  const id = formData.get('id');

  await fetch(`http://localhost:3000/api/projects/${id}`, {
    method: 'DELETE',
  });

  revalidatePath('/dashboard');
}
