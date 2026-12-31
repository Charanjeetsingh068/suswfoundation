import type { CSSProperties } from 'react';
import Ball from '../../../components/drawings/Ball';
import Runner from '../../../components/drawings/Runner';
import Wicket from '../../../components/drawings/Wicket';
import Button from '../../../components/ui/Button';
import { Field } from '../../../components/ui/Field';
import SectionHeading from '../../../components/ui/SectionHeading';
import { entryTopic } from '../../../data/entry';
import type { TopicField } from '../../../data/topics';
import { useMessageForm } from '../../../hooks/useMessageForm';
import type { SportEvent } from '../../../types';
import { messageRows } from '../../../utils/message';

/** The entry form of one event. Every answer is written on the slip beside it, and with each one the runner, or the ball, comes nearer to the line. */
export default function EntryForm({ event }: { event: SportEvent }) {
  const topic = entryTopic(event);
  const { ref, register, setValue, formState: { errors, isSubmitted }, values, opened, check, extraErrors, left, whatsapp, email } = useMessageForm(topic);
  const needed = topic.fields.filter(({ optional }) => !optional).length + 2;

  const pick = ({ name, options = [], many }: TopicField, option: string) => {
    const now = values.extra[name]?.split(', ') ?? [];
    // Several events are kept in the order of the programme, whatever was tapped first.
    const next = many ? options.filter((one) => (one === option ? !now.includes(one) : now.includes(one))).join(', ') : option;
    setValue(`extra.${name}`, next, { shouldValidate: isSubmitted });
  };

  return (
    <section className="section section--white" id="entry">
      <div className="wrap">
        <SectionHeading title="Enter here">Fill in the slip and send it from your own WhatsApp or email. It takes a minute.</SectionHeading>
        <form ref={ref} className="entry" aria-label={`Entry form, ${event.name}`} noValidate onSubmit={(e) => e.preventDefault()}>
          <div className="entry__ask">
            {topic.fields.filter(({ options }) => options).map((field) => {
              const { name, label, options, many } = field;
              const error = extraErrors?.[name]?.message;
              return (
                <fieldset key={name} className="picks" aria-describedby={error && `entry-${name}`} data-invalid={error ? '' : undefined}>
                  <legend>{label}</legend>
                  {options!.map((option) => (
                    <label key={option}>
                      <input type={many ? 'checkbox' : 'radio'} name={`entry-${name}`} checked={(values.extra[name]?.split(', ') ?? []).includes(option)} onChange={() => pick(field, option)} />
                      <span>{option}</span>
                    </label>
                  ))}
                  {error && <p className="field__error" id={`entry-${name}`}>{error}</p>}
                </fieldset>
              );
            })}
            <div className="entry__fields">
              {topic.fields.filter(({ options }) => !options).map(({ name, label }) => (
                <Field key={name} label={label} error={extraErrors?.[name]?.message}>
                  {(control) => <input {...control} {...register(`extra.${name}`)} />}
                </Field>
              ))}
              <Field label={event.sport === 'cricket' ? 'Captain’s name' : 'Your name'} error={errors.name?.message}>
                {(control) => <input {...control} {...register('name')} autoComplete="name" />}
              </Field>
              <Field label="Mobile number" error={errors.mobile?.message}>
                {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
              </Field>
              <div className="entry__wide">
                <Field label="Message (optional)" hint={topic.note} error={errors.message?.message}>
                  {(control) => <textarea {...control} {...register('message')} rows={3} />}
                </Field>
              </div>
            </div>
          </div>
          <div className="slip">
            <div className="slip__sheet" role="group" aria-label="Your entry slip">
              <p className="slip__name">{event.name}</p>
              <p>{event.venue}</p>
              <dl>
                {messageRows(topic, values).map(([label, value]) => <div key={label}><dt>{label}</dt><dd className={value ? 'is-written' : undefined}>{value}</dd></div>)}
              </dl>
            </div>
            <div className="slip__stub">
              <div className={`slip__lane slip__lane--${event.sport}`} aria-hidden="true" style={{ '--done': Math.max(0, 1 - left / needed) } as CSSProperties}>
                <div className="slip__go">{event.sport === 'cricket' ? <Ball /> : <Runner who="man" />}</div>
                {event.sport === 'cricket' && <Wicket />}
              </div>
              <p role="status">{opened ? `Your entry is ready in ${opened}. It reaches us only after you press send there.` : left ? `${left} left to fill in` : 'All filled in. Now send it.'}</p>
              <div className="actions">
                {whatsapp && <Button look="cta" href={whatsapp} onClick={check('WhatsApp')}>Send on WhatsApp</Button>}
                {email && <Button href={email} onClick={check('your email app')}>Send by email</Button>}
              </div>
              <p>We reply with the date, the ground and the reporting time. You are registered only after our reply.</p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
