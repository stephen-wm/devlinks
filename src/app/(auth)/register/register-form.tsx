'use client';

import { type ComponentProps } from 'react';
import { Controller, useForm } from 'react-hook-form'
import { Field, FieldGroup, FieldLabel, FieldError } from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { signUp } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
	name: z.string().min(1, 'Required').min(3, 'Must be at least 3 characters'),
	email: z.string().min(1, 'Required').pipe(z.email('Invalid email')),
	password: z.string().min(1, 'Required').min(8, 'Must be at least 8 characters')
})

interface FormProps extends ComponentProps<'form'> {
	className?: string;
}

type FormValues = z.infer<typeof formSchema>

export function RegisterForm({ className, ...props }: Readonly<FormProps>) {
	const router = useRouter();
	const form = useForm<FormValues>({
		defaultValues: {
			name: '',
			email: '',
			password: ''
		},
		mode: 'onChange',
		resolver: zodResolver(formSchema),
	});

	const { handleSubmit, formState: { isSubmitting }} = form;

	const onSubmit = async (values: FormValues) => {
		await signUp.email({ ...values, callbackURL: '/dashboard' }, {
			onSuccess: () => {
				toast.success('Signed up successfully')
				form.reset()
				router.push('/dashboard')
			},
			onError: (ctx) => {
				if(ctx.error.message.includes('User already exists')) {
					toast.error('Failed to sign up, user already exists')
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
				<Controller name="name" control={form.control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="name">Name *</FieldLabel>

						<Input
							{...field}
							value={field.value ?? ''}
							required
							disabled={isSubmitting}
							type="text"
							id="name"
							placeholder="John Doe"
						/>

						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				<Controller name="email" control={form.control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="email">Email *</FieldLabel>

						<Input
							{...field}
							value={field.value ?? ''}
							required
							disabled={isSubmitting}
							type="email"
							id="email"
							placeholder="john@example.com"
						/>

						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				<Controller name="password" control={form.control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="password">Password *</FieldLabel>

						<Input
							{...field}
							value={field.value ?? ''}
							required
							disabled={isSubmitting}
							type="password"
							id="password"
							placeholder="8+ characters required"
						/>

						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				<Field>
					<Button type="submit" disabled={isSubmitting}>
						{
							isSubmitting ?
								<div className="flex items-center gap-1">
									<Loader2 className="animate-spin size-4" />
									<span>Creating account...</span>
								</div>
							: 'Create account'
						}
				</Button>
				</Field>
			</FieldGroup>
		</form>
	)
}
