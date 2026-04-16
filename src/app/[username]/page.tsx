import { db } from "@/db";
import { links, user } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import ProfileLinks from "./_components/profile-links";

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const dbUser = await db.query.user.findFirst({
    where: eq(user.username, username),
  });

  if (!dbUser) return { title: "Not found" };

  return {
    title: `${dbUser.name} | DevLinks`,
    description: dbUser.bio ?? `Check out ${dbUser.name}'s links`,
  };
}

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;

  const dbUser = await db.query.user.findFirst({
    where: eq(user.username, username),
  });

  if (!dbUser) notFound();

  const userLinks = await db.query.links.findMany({
    where: eq(links.userId, dbUser.id),
    orderBy: (links, { asc }) => [asc(links.displayOrder)],
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-sm">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-white text-2xl font-semibold mb-4">
            {dbUser.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-xl font-semibold">{dbUser.name}</h1>
          <p className="text-sm text-gray-400">@{dbUser.username}</p>
          {dbUser.bio && (
            <p className="text-sm text-gray-500 text-center mt-2 max-w-xs">{dbUser.bio}</p>
          )}
        </div>

        {/* Links */}
        <ProfileLinks links={userLinks} />

        {/* Footer */}
        <p className="text-center text-xs text-gray-300 mt-10">
          Built with DevLinks
        </p>

      </div>
    </div>
  );
}
