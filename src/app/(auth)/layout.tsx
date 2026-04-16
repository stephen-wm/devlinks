import { type ReactNode } from 'react';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: Readonly<{ children: ReactNode }>) {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (session) {
		redirect('/dashboard')
	}

	return (
		<div className="flex-1 flex items-center justify-center">
			{children}
		</div>
	)
}
