import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { mobile } from '../../utils/validation';
import Button from './Button';
import { Field } from './Field';
import SendDetails, { type Rows } from './SendDetails';

const purposes = ['Athletics', 'Cricket', 'Sponsorship', 'Support', 'Other'] as const;
const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  mobile,
  purpose: z.enum(purposes),
  message: z.string().trim().max(500, 'Keep it under 500 characters'),
});
type Values = z.infer<typeof schema>;

export default function EnquiryForm({ purpose = 'Athletics' }: { purpose?: (typeof purposes)[number] }) {
  const [rows, setRows] = useState<Rows | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', mobile: '', purpose, message: '' },
  });

  if (rows) {
    return (
      <>
        <SendDetails title="Website enquiry" rows={rows} note="Your enquiry reaches us only after you send it." />
        <Button onClick={() => setRows(null)}>Change details</Button>
      </>
    );
  }

  const prepare = (values: Values) =>
    setRows([['Name', values.name], ['Mobile', values.mobile], ['About', values.purpose], ['Message', values.message || 'None']]);

  return (
    <form className="form" onSubmit={handleSubmit(prepare)} noValidate>
      <Field label="Your name" error={errors.name?.message}>
        {(control) => <input {...control} {...register('name')} autoComplete="name" />}
      </Field>
      <Field label="Mobile number" error={errors.mobile?.message}>
        {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
      </Field>
      <Field label="What is it about?">
        {(control) => (
          <select {...control} {...register('purpose')}>
            {purposes.map((item) => <option key={item}>{item}</option>)}
          </select>
        )}
      </Field>
      <Field label="Message (optional)" error={errors.message?.message}>
        {(control) => <textarea {...control} {...register('message')} rows={4} />}
      </Field>
      <Button look="cta" type="submit">Check and send</Button>
    </form>
  );
}
