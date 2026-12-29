import { z } from 'zod';
import { mobile, required } from '../../utils/validation';

export const athleteSchema = z.object({
  name: required("Enter the athlete's name"),
  category: z.string({ invalid_type_error: 'Choose boys or girls' }).min(1, 'Choose boys or girls'),
  ageGroup: z.string().min(1, 'Choose an age group'),
  place: required('Enter your village or city'),
  disciplines: z.array(z.string()).min(1, 'Choose at least one event'),
  guardian: required("Enter a parent or guardian's name"),
  mobile,
  consent: z.literal(true, { errorMap: () => ({ message: 'A parent or guardian must agree' }) }),
});

export const maxPlayers = 15;
export const playerNames = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);

export const teamSchema = z.object({
  team: required('Enter the team name'),
  captain: required("Enter the captain's name"),
  mobile,
  place: required('Enter your village or city'),
  // TODO: set the real minimum and maximum once the squad size is confirmed.
  players: z
    .string()
    .refine((text) => playerNames(text).length > 0, 'Enter the players, one name on each line')
    .refine((text) => playerNames(text).length <= maxPlayers, `Enter up to ${maxPlayers} players`),
});

export type AthleteValues = z.infer<typeof athleteSchema>;
export type TeamValues = z.infer<typeof teamSchema>;
