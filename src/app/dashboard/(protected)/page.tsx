import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { Metadata } from 'next';
import { LogOutButton } from '@/components/layout/logout-button';
import AddLinkForm from './_components/add-link-form';
import LinksList from './_components/links-list';
import { db } from '@/db';
import { links, user } from '@/db/schema';
import { eq } from 'drizzle-orm';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Dashboard'
}

export default async function Page() {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	const user = session?.user;

	if (!user) {
		return null
	}

	const userLinks = await db.query.links.findMany({
		where: eq(links.userId, session.user.id),
		orderBy: (links, { asc }) => [asc(links.displayOrder)]
	})

	return (
		<div className="flex flex-1 flex-col ">
			<header className="h-18 w-full max-w-full border-b border-muted flex items-center justify-center">
				<div className="container self-stretch px-4 flex items-center">
					<div className="flex flex-col">
						<span>
							{user.name.split(' ')[0]}
						</span>
						<span className="text-gray">
							devlinks.com/{user.username}
						</span>
					</div>

					<Link href={`/${user.username}`} target="_blank">View profile</Link>
					<LogOutButton className="ml-auto" />
				</div>
			</header>

			<main className="flex-1 w-full max-w-full p-4">
				{/* Add Link */}
				<div className="mb-4">
					<AddLinkForm />
				</div>

				{/* Links */}
				<LinksList links={userLinks} />
			</main>
		</div>
	)
}
