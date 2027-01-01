import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { site } from '../data/site';
import type { Topic } from '../data/topics';
import { contactMessage, type ContactValues } from '../utils/message';
import { mobile, required } from '../utils/validation';
import { whatsappLink } from '../utils/whatsapp';

const schema = z.object({ name: required('Enter your name'), mobile, message: z.string().trim().max(500, 'Keep it under 500 characters') });

/** The form of Contact, Register and Get involved. It writes a message, which the visitor sends from their own WhatsApp or email. */
export function useMessageForm(topic: Topic, page: string) {
  const ref = useRef<HTMLFormElement>(null);
  const [opened, setOpened] = useState('');
  const form = useForm<ContactValues>({ resolver: zodResolver(schema), defaultValues: { name: '', mobile: '', message: '' }, shouldFocusError: false });
  const message = contactMessage(topic, form.watch(), page);

  // Another subject is another message: "it is ready" no longer applies. What was typed stays.
  useEffect(() => setOpened(''), [topic.id]);

  /** The link opens only when the form is complete; otherwise the first gap gets the focus. */
  const check = (app: string) => (event: MouseEvent) => {
    if (schema.safeParse(form.getValues()).success) {
      setOpened(app);
      return;
    }
    event.preventDefault();
    setOpened('');
    void form.handleSubmit(() => {}, () => window.setTimeout(() => ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()))();
  };

  return {
    ...form,
    ref,
    opened,
    check,
    whatsapp: whatsappLink(site.whatsapp, message),
    email: site.email && `mailto:${site.email}?subject=${encodeURIComponent(topic.label)}&body=${encodeURIComponent(message)}`,
  };
}
