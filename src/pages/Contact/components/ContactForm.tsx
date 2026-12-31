import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import { Field } from '../../../components/ui/Field';
import { site } from '../../../data/site';
import { topicById, topics } from '../../../data/topics';
import { useMessageForm } from '../../../hooks/useMessageForm';
import { messageRows } from '../../../utils/message';

/** Questions and requests to the foundation. The visitor sees the message being written, then sends it from their own WhatsApp or email. Entries to events have their own form on the event page. */
export default function ContactForm() {
  const [params] = useSearchParams();
  const asked = params.get('about');
  const [topic, setTopic] = useState(topics[topics.length - 1]);
  const { ref, register, clearErrors, formState: { errors }, values, opened, check, extraErrors, whatsapp, email } = useMessageForm(topic);

  // Read after the first paint: the ready-made HTML does not know the address's ?about=.
  useEffect(() => {
    const found = topicById(asked);
    if (found) setTopic(found);
  }, [asked]);

  return (
    <form ref={ref} className="contact-form" id="form" noValidate onSubmit={(event) => event.preventDefault()}>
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
          <p>Hello,</p>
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
