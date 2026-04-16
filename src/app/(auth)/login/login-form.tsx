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
import { signIn } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
	email: z.string().min(1, 'Required').pipe(z.email('Invalid email')),
	password: z.string().min(1, 'Required')
})

interface FormProps extends ComponentProps<'form'> {
	className?: string;
}

type FormValues = z.infer<typeof formSchema>

export function LoginForm({ className, ...props }: Readonly<FormProps>) {
	const router = useRouter();
	const form = useForm<FormValues>({
		defaultValues: {
			email: '',
			password: ''
		},
		mode: 'onChange',
		resolver: zodResolver(formSchema),
	});

	const { handleSubmit, formState: { isSubmitting }} = form;

	const onSubmit = async (values: FormValues) => {
		await signIn.email({ ...values, callbackURL: '/dashboard' }, {
			onSuccess: () => {
				toast.success('Signed in successfully')
				router.push('/dashboard')
			},
			onError: (ctx) => {
				toast.error(ctx.error.message)
				form.reset()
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
							placeholder="••••••••••••••••"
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
									<span>Logging in...</span>
								</div>
							: 'Login'
						}
				</Button>
				</Field>
			</FieldGroup>
		</form>
	)
}
