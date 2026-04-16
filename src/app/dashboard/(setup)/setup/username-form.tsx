'use client';

import { type ComponentProps } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { authClient } from '@/lib/auth-client';

const formSchema = z.object({
	username: z.string().min(1, "Required").min(2, "Must be at least 2 characters")
})

interface FormProps extends ComponentProps<'form'> {
	readonly className?: string
}

type FormValues = z.infer<typeof formSchema>;

export default function UsernameForm({ className, ...props }: FormProps) {
	const router = useRouter();
	const form = useForm<FormValues>({
		defaultValues: {
			username: ''
		},
		resolver: zodResolver(formSchema),
		mode: 'onChange'
	})

	const { handleSubmit, formState: { isSubmitting }} = form;

	const onSubmit = async (values: FormValues) => {
		await authClient.updateUser({
			...values,
			fetchOptions: {
				onSuccess: () => {
					toast.success('Username set')
					router.push('/dashboard')
				},
				onError: (ctx) => {
					console.log(ctx.error.message)
					toast.error(ctx.error.message)
					form.reset()
				}
			}
		})
	}

	return (
		<form
			className={cn('space-y-6', className)}
			noValidate
			onSubmit={handleSubmit(onSubmit)}
			{...props}
		>
			<FieldGroup className="gap-4">
				<Controller name="username" control={form.control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="username">Username *</FieldLabel>
						<Input
							{...field}
							id="username"
							value={field.value ?? ''}
							disabled={isSubmitting}
							placeholder="Your username"
							required
						/>

						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				<Field>
					<Button type="submit" className="cursor-pointer" disabled={isSubmitting}>
						{
							isSubmitting ?
								<div className="flex items-center gap-2">
									<Loader2 className="animate-spin size-4" />
									<span>Setting username...</span>
								</div>
							: 'Set username'
						}
					</Button>
				</Field>
			</FieldGroup>
		</form>
	)
}
