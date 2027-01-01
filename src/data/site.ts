/** Contact details and names used across the whole site. Change them only here. */
export const site = {
  name: 'Shaheed Udham Singh Sports Welfare Foundation (All India)',
  shortName: 'Shaheed Udham Singh Foundation',
  tagline: 'One Effort For Nation – One Effort For Life',
  motto: 'Jai Hind, Vande Mataram',
  about: 'A public charitable trust in Ambala, Haryana. We organise athletics and cricket, and help young players with coaching, travel and injury care.',
  regdNo: '1716', // TODO: check against the registration certificate.
  /** TODO: live domain without a trailing slash, e.g. "https://www.example.com". Turns on canonical links and sitemap.xml. */
  url: '',
  /** Country code + number, digits only. Turns on the WhatsApp buttons. */
  whatsapp: '917009090997',
  phone: '+91-7009090997',
  email: 'sus.sportswelfarefoundation@gmail.com',
  upiId: '', // TODO
  officeHours: 'Every day, 9 AM to 5 PM', // From the foundation's own Google profile, 2027-01-01.
  address: {
    street: 'Plot No. 4, Aradhya Enclave, Saha',
    city: 'Ambala',
    state: 'Haryana',
    pin: '133104',
  },
  /** TODO: fill in each page address. The icon appears once its address is here. */
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/susswfoundation/' },
    // The cid is the fixed number of our Google Business Profile. A search address would break.
    { name: 'Google', href: 'https://www.google.com/maps?cid=16176347925618056229' },
    { name: 'Instagram', href: '' },
    { name: 'YouTube', href: '' },
  ] as { name: string; href: string }[],
};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.pin}`;

/** Places people can visit, each shown with its map on the Contact page. `map` is what Google Maps finds: with the plot number it lists places far apart. TODO: the exact pin, and the second place once its address is confirmed. */
export const places = [
  { name: 'Our office', address: addressLine, map: `Aradhya Enclave, Saha, ${site.address.city}, ${site.address.state} ${site.address.pin}` },
];
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(places[0].map)}`;
