import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState, type MouseEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../../components/ui/Button';
import { Field } from '../../../components/ui/Field';
import { site } from '../../../data/site';
import { topicById, topics, type Topic } from '../../../data/topics';
import { mobile, required } from '../../../utils/validation';
import { whatsappLink } from '../../../utils/whatsapp';
import { contactMessage, messageRows, type ContactValues } from '../message';

const schemaFor = (topic: Topic) =>
  z.object({
    name: required('Enter your name'),
    mobile,
    message: z.string().trim().max(500, 'Keep it under 500 characters'),
    extra: z.object(Object.fromEntries(topic.fields.map(({ name, error, options, type }) => [name, options || type ? z.string({ required_error: error }).min(1, error) : z.string({ required_error: error }).trim().min(2, error)]))),
  });

/** The only form on the site. The visitor sees the message being written, then sends it from their own WhatsApp or email. */
export default function ContactForm() {
  const [params] = useSearchParams();
  const asked = params.get('about');
  const [topic, setTopic] = useState(topics[topics.length - 1]);
  const [opened, setOpened] = useState('');
  const { register, handleSubmit, getValues, watch, clearErrors, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(schemaFor(topic)),
    defaultValues: { name: '', mobile: '', message: '', extra: {} },
  });

  // Read after the first paint: the ready-made HTML does not know the address's ?about=.
  useEffect(() => {
    const found = topicById(asked);
    if (found) setTopic(found);
  }, [asked]);

  const values = watch();
  const message = contactMessage(topic, values);
  const whatsapp = whatsappLink(site.whatsapp, message);
  const email = site.email && `mailto:${site.email}?subject=${encodeURIComponent(topic.label)}&body=${encodeURIComponent(message)}`;
  const extraErrors = errors.extra as Record<string, { message?: string }> | undefined;

  /** The link opens only when the form is complete; otherwise the first gap gets the focus. */
  const check = (app: string) => (event: MouseEvent) => {
    if (schemaFor(topic).safeParse(getValues()).success) {
      setOpened(app);
      return;
    }
    event.preventDefault();
    setOpened('');
    void handleSubmit(() => {})();
  };

  return (
    <form className="contact-form" id="form" noValidate onSubmit={(event) => event.preventDefault()}>
      <fieldset className="topics">
        <legend>What is it about?</legend>
        {topics.map((item) => (
          <label key={item.id} htmlFor={`about-${item.id}`}>
            <input type="radio" id={`about-${item.id}`} name="about" value={item.id} checked={item.id === topic.id} onChange={() => { clearErrors(); setTopic(item); }} />
            <span>{item.label}</span> <small>{item.hint}</small>
          </label>
        ))}
      </fieldset>

      <div className="contact-form__fields">
        <Field label="Your name" error={errors.name?.message}>
          {(control) => <input {...control} {...register('name')} autoComplete="name" />}
        </Field>
        <Field label="Mobile number" error={errors.mobile?.message}>
          {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
        </Field>
        {topic.fields.map(({ name, label, options, type = 'text' }) => (
          <Field key={`${topic.id}-${name}`} label={label} error={extraErrors?.[name]?.message}>
            {(control) => options ? (
              <select {...control} {...register(`extra.${name}`)}>
                <option value="">Choose</option>
                {options.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : <input {...control} {...register(`extra.${name}`)} type={type} />}
          </Field>
        ))}
        <div className="contact-form__wide">
          <Field label="Message (optional)" error={errors.message?.message}>
            {(control) => <textarea {...control} {...register('message')} rows={4} />}
          </Field>
          {topic.note && <p className="contact-form__note">{topic.note}</p>}
        </div>
      </div>

      <div className="letter">
        <div className="letter__sheet" role="group" aria-label="Your message">
          <p>Namaste,</p>
          <p>{topic.opening}</p>
          <dl>
            {messageRows(topic, values).map(([label, value]) => (
              <div key={label} className={value ? 'is-written' : undefined}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          {values.message && <p className="letter__words">{values.message}</p>}
        </div>
        <div className="actions">
          {whatsapp && <Button look="cta" href={whatsapp} onClick={check('WhatsApp')}>Send on WhatsApp</Button>}
          {email && <Button href={email} onClick={check('your email app')}>Send by email</Button>}
        </div>
        <p role="status">{opened ? `Your message is ready in ${opened}. It reaches us only after you press send there.` : ''}</p>
        {site.phone && <p>Would you rather talk? Call <a href={`tel:${site.phone}`}>{site.phone}</a></p>}
      </div>
    </form>
  );
}
