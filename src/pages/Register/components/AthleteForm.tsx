import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Bib from '../../../components/drawings/Bib';
import { ChoiceGroup, Field } from '../../../components/ui/Field';
import SendDetails from '../../../components/ui/SendDetails';
import { eventsBySport } from '../../../data/events';
import { useStepForm } from '../../../hooks/useStepForm';
import { athleteSchema, type AthleteValues } from '../schema';
import Steps from './Steps';

const fields: (keyof AthleteValues)[][] = [['name', 'category', 'ageGroup', 'place'], ['disciplines', 'guardian', 'mobile', 'consent']];
const names = ['The athlete', 'Events and contact', 'Check and send'];

export default function AthleteForm() {
  const [event] = eventsBySport('athletics');
  const form = useForm<AthleteValues>({
    resolver: zodResolver(athleteSchema),
    defaultValues: { name: '', category: '', ageGroup: '', place: '', disciplines: [], guardian: '', mobile: '' },
  });
  const { register, watch, getValues, formState: { errors } } = form;
  const { step, next, back } = useStepForm(form, fields);
  const [name, category, ageGroup] = watch(['name', 'category', 'ageGroup']);

  const v = getValues();

  return (
    <Steps
      names={names}
      current={step}
      onNext={next}
      onBack={back}
      aside={<Bib top={`${event.day} ${event.month}, Ambala`} figure={ageGroup ? `U${ageGroup.replace('Under ', '')}` : 'U–'} name={[name || 'Your name', category].filter(Boolean).join(' · ')} />}
    >
      {step === 0 && (
        <>
          <Field label="Athlete's full name" error={errors.name?.message}>
            {(control) => <input {...control} {...register('name')} autoComplete="off" />}
          </Field>
          <ChoiceGroup legend="Category" error={errors.category?.message}>
            {event.categories.map((item) => (
              <label key={item}><input type="radio" value={item} {...register('category')} />{item}</label>
            ))}
          </ChoiceGroup>
          <Field label="Age group" hint="The cut-off date will be announced. We check age at the ground." error={errors.ageGroup?.message}>
            {(control) => (
              <select {...control} {...register('ageGroup')}>
                <option value="">Choose</option>
                {event.ageGroups.map((group) => <option key={group}>{group}</option>)}
              </select>
            )}
          </Field>
          <Field label="Village or city" error={errors.place?.message}>
            {(control) => <input {...control} {...register('place')} autoComplete="address-level2" />}
          </Field>
        </>
      )}
      {step === 1 && (
        <>
          <ChoiceGroup legend="Events" error={errors.disciplines?.message}>
            {event.disciplines.map((item) => (
              <label key={item}><input type="checkbox" value={item} {...register('disciplines')} />{item}</label>
            ))}
          </ChoiceGroup>
          <Field label="Parent or guardian's name" error={errors.guardian?.message}>
            {(control) => <input {...control} {...register('guardian')} autoComplete="name" />}
          </Field>
          <Field label="Mobile number" error={errors.mobile?.message}>
            {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
          </Field>
          <ChoiceGroup legend="Permission" error={errors.consent?.message}>
            <label><input type="checkbox" {...register('consent')} />I am the parent or guardian, or an athlete aged 18 or over, and I agree to this entry.</label>
          </ChoiceGroup>
        </>
      )}
      {step === 2 && (
        <SendDetails
          title={`Athletics entry: ${event.name}`}
          rows={[['Athlete', v.name], ['Category', v.category], ['Age group', v.ageGroup], ['From', v.place], ['Events', v.disciplines.join(', ')], ['Parent or guardian', v.guardian], ['Mobile', v.mobile]]}
          note="You are not registered until the foundation replies to confirm."
        />
      )}
    </Steps>
  );
}
