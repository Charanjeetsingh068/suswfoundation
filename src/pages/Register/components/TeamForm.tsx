import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Field } from '../../../components/ui/Field';
import SendDetails from '../../../components/ui/SendDetails';
import { eventsBySport } from '../../../data/events';
import { useStepForm } from '../../../hooks/useStepForm';
import { maxPlayers, playerNames, teamSchema, type TeamValues } from '../schema';
import Steps from './Steps';
import TeamSheet from './TeamSheet';

const fields: (keyof TeamValues)[][] = [['team', 'captain', 'mobile', 'place'], ['players']];
const names = ['The team', 'The players', 'Check and send'];

export default function TeamForm() {
  const [event] = eventsBySport('cricket');
  const form = useForm<TeamValues>({
    resolver: zodResolver(teamSchema),
    defaultValues: { team: '', captain: '', mobile: '', place: '', players: '' },
  });
  const { register, watch, getValues, formState: { errors } } = form;
  const { step, next, back } = useStepForm(form, fields);
  const [team, players] = watch(['team', 'players']);

  const v = getValues();

  // TODO: when an entry fee is announced, add a payment step here (Razorpay; keys must stay on a server).
  return (
    <Steps names={names} current={step} onNext={next} onBack={back} aside={<TeamSheet team={team} players={playerNames(players)} />}>
      {step === 0 && (
        <>
          <Field label="Team name" error={errors.team?.message}>
            {(control) => <input {...control} {...register('team')} autoComplete="off" />}
          </Field>
          <Field label="Captain's name" error={errors.captain?.message}>
            {(control) => <input {...control} {...register('captain')} autoComplete="name" />}
          </Field>
          <Field label="Mobile number" error={errors.mobile?.message}>
            {(control) => <input {...control} {...register('mobile')} type="tel" inputMode="numeric" autoComplete="tel-national" />}
          </Field>
          <Field label="Village or city" error={errors.place?.message}>
            {(control) => <input {...control} {...register('place')} autoComplete="address-level2" />}
          </Field>
        </>
      )}
      {step === 1 && (
        <Field label="Players" hint={`One name on each line, up to ${maxPlayers}. The final squad size will be announced.`} error={errors.players?.message}>
          {(control) => <textarea {...control} {...register('players')} rows={11} />}
        </Field>
      )}
      {step === 2 && (
        <SendDetails
          title={`Cricket team entry: ${event.name}`}
          rows={[['Team', v.team], ['Captain', v.captain], ['Mobile', v.mobile], ['From', v.place], ['Players', playerNames(v.players).join(', ')]]}
          note="Your team is not registered until the foundation replies to confirm."
        />
      )}
    </Steps>
  );
}
