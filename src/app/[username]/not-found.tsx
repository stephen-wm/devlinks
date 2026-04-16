import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Not Found'
}

export default function NotFound() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="text-center">
				<h1 className="text-2xl font-semibold tracking-tight mb-2">Profile not found</h1>
				<p className="text-gray-400 text-sm mb-6 text-balance">
					This username doesn&apos;t exist on DevLinks.
				</p>
				<Link href="/" className="text-sm font-medium underline underline-offset-4">Go Home</Link>
			</div>
		</div>
	)
}
