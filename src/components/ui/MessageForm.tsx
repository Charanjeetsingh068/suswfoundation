import { CircleAlert, CircleCheck } from 'lucide-react';
import type { Topic } from '../../data/topics';
import { useMessageForm } from '../../hooks/useMessageForm';
import Button from './Button';
import { Field } from './Field';

interface Props {
  /** The page it stands on; the message we receive names it. */
  page: 'Contact' | 'Register' | 'Get involved';
  /** The subjects to choose from, and the chosen one. */
  topics: Topic[];
  topic: Topic;
  onTopic: (topic: Topic) => void;
}

/** The one form of the site, the same on Contact, Register and Get involved and nowhere else (owner): a subject, a name, a number, a message. */
export default function MessageForm({ page, topics, topic, onTopic }: Props) {
  const { ref, register, formState: { errors }, opened, check, whatsapp, send, sending } = useMessageForm(topic, page);
  const groups = [...new Set(topics.map(({ group }) => group))];
  const said = {
    no: opened ? `Your message is ready in ${opened}. It reaches us only after you press send there.` : 'We reply and talk through the rest with you.',
    'on its way': 'Sending your message.',
    sent: 'Your message is sent. We will call or write to you on your mobile number.',
    failed: 'Your message was not sent. Please try again, or send it on WhatsApp.',
  }[sending];
  const choices = (list: Topic[]) => list.map(({ id, label }) => <option key={id} value={id}>{label}</option>);

  return (
    <form ref={ref} className="sheet" aria-label={`${page} form`} noValidate onSubmit={send}>
      <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="sheet__fields">
        <div className="sheet__full">
          <Field label="What is it about?">
            {(control) => (
              <select {...control} value={topic.id} onChange={({ target }) => onTopic(topics.find(({ id }) => id === target.value)!)}>
                {groups.length > 1
                  ? groups.map((group) => <optgroup key={group} label={group}>{choices(topics.filter((one) => one.group === group))}</optgroup>)
                  : choices(topics)}
              </select>
            )}
          </Field>
        </div>
        <Field label="Your name" error={errors.name?.message}>
          {(control) => <input {...control} {...register('name')} autoComplete="name" />}
        </Field>
        <Field label="Mobile number" error={errors.mobile?.message}>
          {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
        </Field>
        <div className="sheet__full">
          <Field label="Message (optional)" hint={topic.note} error={errors.message?.message}>
            {(control) => <textarea {...control} {...register('message')} rows={4} />}
          </Field>
        </div>
      </div>
      <div className="sheet__foot">
        <div className="actions">
          <Button look="cta" type="submit">{sending === 'on its way' ? 'Sending…' : 'Send message'}</Button>
          {whatsapp && <Button href={whatsapp} onClick={check('WhatsApp')}>Send on WhatsApp</Button>}
        </div>
        <p role="status" className={sending === 'sent' || sending === 'failed' ? `sheet__said sheet__said--${sending}` : undefined}>
          {sending === 'sent' && <CircleCheck aria-hidden="true" />}
          {sending === 'failed' && <CircleAlert aria-hidden="true" />}
          {said}
        </p>
      </div>
    </form>
  );
}
