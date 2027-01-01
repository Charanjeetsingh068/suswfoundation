import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { site } from '../data/site';
import type { Topic } from '../data/topics';
import { contactMessage, type ContactValues } from '../utils/message';
import { mobile, required } from '../utils/validation';
import { whatsappLink } from '../utils/whatsapp';

const schema = z.object({ name: required('Enter your name'), mobile, message: z.string().trim().max(500, 'Keep it under 500 characters') });

/** The form of Contact, Register and Get involved. It goes to our mailbox through public/send.php, or the visitor sends it from their own WhatsApp. */
export type Sending = 'no' | 'on its way' | 'sent' | 'failed';

export function useMessageForm(topic: Topic, page: string) {
  const ref = useRef<HTMLFormElement>(null);
  const [opened, setOpened] = useState('');
  const [sending, setSending] = useState<Sending>('no');
  const form = useForm<ContactValues>({ resolver: zodResolver(schema), defaultValues: { name: '', mobile: '', message: '' }, shouldFocusError: false });
  const message = contactMessage(topic, form.watch(), page);

  // Another subject is another message: "it is ready" no longer applies. What was typed stays.
  useEffect(() => { setOpened(''); setSending('no'); }, [topic.id]);

  const toFirstGap = () => window.setTimeout(() => ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending === 'on its way') return; // a second press sends nothing twice
    const website = new FormData(event.currentTarget).get('website'); // filled in by robots only
    setOpened('');
    void form.handleSubmit(async (values) => {
      setSending('on its way');
      try {
        const reply = await fetch(`${import.meta.env.BASE_URL}send.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, subject: topic.label, page, website }),
        });
        if (!reply.ok || (await reply.json()).ok !== true) throw new Error('not sent');
        form.reset();
        setSending('sent');
      } catch {
        setSending('failed'); // what was typed stays, and WhatsApp still works
      }
    }, () => { setSending('no'); toFirstGap(); })();
  };

  /** The link opens only when the form is complete; otherwise the first gap gets the focus. */
  const check = (app: string) => (event: MouseEvent) => {
    if (schema.safeParse(form.getValues()).success) {
      setOpened(app);
      setSending('no');
      return;
    }
    event.preventDefault();
    setOpened('');
    void form.handleSubmit(() => {}, toFirstGap)();
  };

  return {
    ...form,
    ref,
    opened,
    check,
    send,
    sending,
    whatsapp: whatsappLink(site.whatsapp, message),
  };
}
