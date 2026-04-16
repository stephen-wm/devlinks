import { Metadata } from 'next';
import Link from 'next/link';
import { LoginForm } from './login-form';
import { Card, CardFooter, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
	title: 'Log in'
};

export default function Page() {
	return (
		<Card className="w-full max-w-md">
			<CardHeader>
				<CardTitle>
					Welcome back
				</CardTitle>
				<CardDescription>
					Sign in to your DevLinks account
				</CardDescription>
			</CardHeader>

			<CardContent>
				<LoginForm />
			</CardContent>

			<CardFooter>
				<p className="text-sm text-muted-foreground text-center mx-auto">
					Don&apos;t have an account?{' '}
					<Link href="/register" className="text-primary font-medium">Register</Link>
				</p>
			</CardFooter>
		</Card>
	)
}
