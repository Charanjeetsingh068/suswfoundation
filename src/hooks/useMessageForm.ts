import { zodResolver } from '@hookform/resolvers/zod';
import { useRef, useState, type MouseEvent } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { site } from '../data/site';
import type { Topic } from '../data/topics';
import { contactMessage, type ContactValues } from '../utils/message';
import { mobile, required } from '../utils/validation';
import { whatsappLink } from '../utils/whatsapp';

const schemaFor = (topic: Topic) =>
  z.object({
    name: required('Enter your name'),
    mobile,
    message: z.string().trim().max(500, 'Keep it under 500 characters'),
    extra: z.object(Object.fromEntries(topic.fields.map(({ name, error, options, type, optional }) => {
      if (optional) return [name, z.string().optional()];
      const text = z.string({ required_error: error });
      return [name, options || type ? text.min(1, error) : text.trim().min(2, error)];
    }))),
  });

/** A form that writes a message, which the visitor sends from their own WhatsApp or email. Used on the Contact page and on every event page. */
export function useMessageForm(topic: Topic) {
  const ref = useRef<HTMLFormElement>(null);
  const [opened, setOpened] = useState('');
  const form = useForm<ContactValues>({ resolver: zodResolver(schemaFor(topic)), defaultValues: { name: '', mobile: '', message: '', extra: {} }, shouldFocusError: false });
  const values = form.watch();
  const message = contactMessage(topic, values);
  const result = schemaFor(topic).safeParse(values);

  /** The link opens only when the form is complete; otherwise the first gap on the page gets the focus. */
  const check = (app: string) => (event: MouseEvent) => {
    if (schemaFor(topic).safeParse(form.getValues()).success) {
      setOpened(app);
      return;
    }
    event.preventDefault();
    setOpened('');
    void form.handleSubmit(() => {}, () => window.setTimeout(() => ref.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid] input')?.focus()))();
  };

  return {
    ...form,
    ref,
    values,
    opened,
    check,
    extraErrors: form.formState.errors.extra as Record<string, { message?: string }> | undefined,
    /** How many answers are still missing or not right. */
    left: result.success ? 0 : new Set(result.error.issues.map(({ path }) => path.join('.'))).size,
    whatsapp: whatsappLink(site.whatsapp, message),
    email: site.email && `mailto:${site.email}?subject=${encodeURIComponent(topic.label)}&body=${encodeURIComponent(message)}`,
  };
}
