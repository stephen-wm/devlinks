import { Metadata } from 'next'
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
	title: 'DevLinks - Link in bio for Developers'
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <header className="h-18 w-full max-w-full flex items-center justify-center border-b border-muted">
				<div className="container self-stretch flex items-center px-4">
					{/* Branding */}
					<Link href="/" className="text-lg tracking-tight font-semibold">
						<span className="hover:opacity-80 transition-opacity duration-200">DevLinks</span>
					</Link>

					{/* Menu */}
					<nav className="ml-auto flex items-center gap-2">
						<Button asChild variant="ghost">
							<Link href="/login">Log in</Link>
						</Button>
						
						<Button asChild>
							<Link href="/register">Get started</Link>
						</Button>
					</nav>
				</div>
			</header>

			<main className="flex-1 flex flex-col">
				{/* Hero */}
				<section className="h-full min-h-[calc(100vh-72px)] flex items-center justify-center">
					<div className="container px-4 flex items-center justify-center flex-col text-center">
						<div className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
							<span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
							Free forever · No credit card required
						</div>

						<h1 className="text-5xl xl:text-6xl font-semibold tracking-tight max-w-lg mb-4 leading-tight">
							One link for all your developer profiles
						</h1>

						<p className="text-gray-400 text-lg max-w-md mb-8">
							Share your GitHub, Twitter, LinkedIn and more, all from a single, clean profile page.
						</p>

						<div className="flex items-center gap-3">
							<Link href="/register" className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
								Claim your profile
							</Link>

							<Link href="/adande" className="text-sm text-gray-400 hover:text-black transition-colors">
								See an example
							</Link>
						</div>
					</div>
				</section>
			</main>

			<footer className="h-18 w-full max-w-full border-t border-muted flex items-center justify-center">
				<p className="text-xs text-gray-300 text-balance">
					Built with Next.js &middot; Deployed on Vercel
				</p>
			</footer>
    </div>
  );
}
