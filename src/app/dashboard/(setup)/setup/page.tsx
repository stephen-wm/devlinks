import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Metadata } from 'next';
import { CardHeader, Card, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import UsernameForm from './username-form';

export const metadata: Metadata = {
	title: 'Setup'
}

export default async function Page() {
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) redirect('/login')

	return(
		<div className="flex flex-1 items-center justify-center bg-gray-50">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>Claim your username</CardTitle>
					<CardDescription>This will be your public profile URL:</CardDescription>
				</CardHeader>

				<CardContent>
					<UsernameForm />
				</CardContent>
			</Card>
		</div>
	)
}
