import { auth } from '@/lib/auth';
import { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: Readonly<{ children: ReactNode }>) {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (!session) redirect('/login')

	return (
		<div className="min-h-screen w-full max-w-full flex-1 flex border border-red-500">
			{children}
		</div>
	)
}
