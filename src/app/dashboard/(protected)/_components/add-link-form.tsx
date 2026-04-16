'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { platformConfig } from '@/lib/platforms';
import { addLink } from '@/actions/links';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { linkSchema, type LinkFormValues, PLATFORMS } from '@/lib/validations/link';
import { Plus } from 'lucide-react';
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select';

export default function AddLinkForm({ className, ...props }: Readonly<{ className?: string }>) {
	const [open, setOpen] = useState<boolean>(false);

	const {
		register,
		handleSubmit,
		watch,
		control,
		reset,
		formState: { errors, isSubmitting }
	} = useForm<LinkFormValues>({
		resolver: zodResolver(linkSchema),
		defaultValues: { platform: "github" }
	});

	const selectedPlatform = watch("platform");

	const onSubmit = async (data: LinkFormValues) => {
		const result = await addLink(data);

		if (result.error) return;

		reset();
		setOpen(false)
	}

	if (!open) {
		return (
			<Button onClick={() => setOpen(true)}><Plus className="size-4"/>Add a link</Button>
		)
	}

	return (
		<form
			className={cn('space-y-6', className)}
			onSubmit={handleSubmit(onSubmit)}
			{...props}
		>
			<FieldGroup className="gap-4">
				<Controller name="platform" control={control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="platform">Platform</FieldLabel>

						<Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
							<SelectTrigger>
								<SelectValue placeholder="Select a platform" />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									<SelectLabel>Platforms</SelectLabel>
									{PLATFORMS.map((p) => (
										<SelectItem key={p} value={p}>{platformConfig[p].label}</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>

						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				{/* Title */}
				<Controller name="title" control={control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="title">Label</FieldLabel>
						<Input
							{...field}
							type="text"
							value={field.value ?? ''}
							disabled={isSubmitting}
							placeholder={`My ${platformConfig[selectedPlatform]?.label ?? 'Link'}`}
						/>

						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				{/* URL */}
				<Controller name="url" control={control} render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="title">URL</FieldLabel>
						<Input
							id="title"
							{...field}
							type="text"
							value={field.value ?? ''}
							disabled={isSubmitting}
							placeholder={`My ${platformConfig[selectedPlatform]?.placeholder ?? 'https://...'}`}
							{...register('url')}
						/>

						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</Field>
				)} />

				{/* Actions */}
				<Field>
					<div className="flex gap-2">
						<Button
							variant="outline"
							onClick={() => { reset(); setOpen(false); }}
							type="button"
						>
							Cancel
						</Button>

						<Button
							type="submit"
							disabled={isSubmitting}
						>
							{ isSubmitting ? "Saving..." : "Save link" }
						</Button>
					</div>
				</Field>
			</FieldGroup>
		</form>
	)
}
