export interface TrustDocument {
  name: string;
  text: string;
  /** Address of a copy without Aadhaar numbers, home addresses or signatures. The link appears once it is here. */
  file?: string;
}

/** Only what is true today (docs/FACTS.md). Never a sample certificate: people give money on the strength of these. */
export const documents: TrustDocument[] = [
  { name: 'Trust deed', text: 'Made at Ambala in 2026. It sets our aims and how the trust is run. A copy without private details will be added.' },
  { name: 'Registration certificate', text: 'A copy will be added here.' },
  { name: '12A and 80G', text: 'We claim no tax benefit today. If the certificate is granted, it will be shown here.' },
  { name: 'Audit report', text: 'The deed asks for an audit by a chartered accountant every year. The first report follows our first financial year.' },
];
