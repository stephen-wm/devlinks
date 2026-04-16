import { Metadata } from 'next';
import { RegisterForm } from './register-form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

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
		</Card>
	)
}
