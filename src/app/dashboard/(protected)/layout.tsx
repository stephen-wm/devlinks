import { auth } from '@/lib/auth';
import { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: Readonly<{ children: ReactNode }>) {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (!session) redirect('/login')

	// If no username yet and not already on setup page, redirect to /setup
	if (!session.user.username) {
		redirect('/dashboard/setup')
	}

	return (
		<div className="min-h-screen w-full max-w-full flex-1 flex">
			{children}
		</div>
	)
}
