'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { signOut } from '@/lib/auth-client';
import { toast } from 'sonner';

export function LogOutButton({ className, ...props }: Readonly<{ className?: string }>) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const handleSignOut = async () => {
		if (isLoading) return;

		setIsLoading(true)

		await signOut({
			fetchOptions: {
				onSuccess: () => {
					toast.success('Logged out successfully')
					router.push('/login')
				},
				onError: () => {
					setIsLoading(false);
					toast.error('Something went wrong')
				}
			}
		})
	}

	return (
		<Button
			className={cn('cursor-pointer', className)}
			onClick={handleSignOut}
			disabled={isLoading}
			{...props}
		>
			{
				isLoading ?
					<div className="flex items-center gap-2">
						<Loader2 className="size-4 animate-spin" />
						<span>Logging out...</span>
					</div>
				:
				<div className="flex items-center gap-2">
					<LogOut className="size-4" />
					<span>Log out</span>
				</div>
			}
		</Button>
	)
}
