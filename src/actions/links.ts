'use server';

import { auth } from '@/lib/auth';
import { db } from '@/db';
import { links } from '@/db/schema';
import { sql, eq } from 'drizzle-orm'
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { linkSchema } from '@/lib/validations/link';

export async function addLink(data: unknown) {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (!session) return { error: "Unauthorized" };

	const parsed = linkSchema.safeParse(data);

	if (!parsed.success) return { error: 'Invalid data' };

	const { title, url, platform } = parsed.data;

	const existing = await db.query.links.findMany({
		where: eq(links.userId, session.user.id),
	});

	await db.insert(links).values({
		userId: session.user.id,
		title,
		url,
		platform,
		displayOrder: existing.length
	});

	revalidatePath('/dashboard');

	return {
		success: true
	}
}

export async function deleteLink(id: string) {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (!session) return { error: "Unauthorized" };

	const link = await db.query.links.findFirst({
		where: eq(links.id, id),
	});

	if (!link || link.userId !== session.user.id) return { error: 'Unauthorized' };

	await db.delete(links).where(eq(links.id, id));

	revalidatePath('/dashboard');

	return {
		success: true
	};
}

export async function trackClick(id: string) {
	await db
		.update(links)
		.set({ clicks: sql`${links.clicks} + 1` })
		.where(eq(links.id, id))
}
