import type { Member } from '../types';
import { images } from './images';

const { team: photo } = images;

/** Names, roles and photos from the trust deed, in the order of the table there. */
export const team: Member[] = [
  { name: 'Jasvinder Singh', role: 'Founder and National President', photo: photo.jasvinderSingh },
  { name: 'Rajesh Kumar', role: 'General Secretary', photo: photo.rajeshKumar },
  { name: 'Gurpreet Singh', role: 'National Organizing Secretary', photo: photo.gurpreetSingh },
  { name: 'Sukhvir Singh', role: 'Cashier', photo: photo.sukhvirSingh },
  { name: 'Raj Kumar', role: 'Joint Secretary', photo: photo.rajKumar },
  { name: 'Satnam Singh', role: 'Vice-President', photo: photo.satnamSingh },
  { name: 'Gurcharan Kumar', role: 'Executive Member', photo: photo.gurcharanKumar },
  { name: 'Parvinder Pal Singh', role: 'Executive Member', photo: photo.parvinderPalSingh },
  { name: 'Sumit Kumar', role: 'Executive Member', photo: photo.sumitKumar },
];
