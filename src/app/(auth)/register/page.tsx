import { Metadata } from 'next';
import Link from 'next/link';
import { RegisterForm } from './register-form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

export const metadata: Metadata = {
	title: 'Register'
};

export default function Page() {
	return (
		<Card className="w-full max-w-md">
			<CardHeader>
				<CardTitle>
					Create account
				</CardTitle>
				<CardDescription>
					Get your DevLinks profile in seconds
				</CardDescription>
			</CardHeader>

			<CardContent>
				<RegisterForm />
			</CardContent>

			<CardFooter>
				<p className="text-sm text-muted-foreground text-center mx-auto">
					Already have an account? <Link href="/login" className="text-primary font-medium">Log in</Link>
				</p>
			</CardFooter>
		</Card>
	)
}
