/** Contact details and names used across the whole site. Change them only here. */
export const site = {
  name: 'Shaheed Udham Singh Sports Welfare Foundation (All India)',
  shortName: 'Shaheed Udham Singh Foundation',
  tagline: 'One Effort For Nation – One Effort For Life',
  motto: 'Jai Hind, Vande Mataram',
  regdNo: '1716', // TODO: check against the registration certificate.
  /** TODO: live domain without a trailing slash, e.g. "https://www.example.com". Turns on canonical links and sitemap.xml. */
  url: '',
  /** Country code + number, digits only. Turns on the WhatsApp buttons. */
  whatsapp: '917009090997',
  phone: '+91-7009090997',
  email: 'sus.sportswelfarefoundation@gmail.com',
  upiId: '', // TODO
  officeHours: '', // TODO
  address: {
    street: 'Plot No. 4, Aradhya Enclave, Saha',
    city: 'Ambala',
    state: 'Haryana',
    pin: '133104',
  },
  /** TODO: fill in each page address. Without one the icon shows but is not a link; delete the line if there is no such page. */
  social: [
    { name: 'Facebook', href: '' },
    { name: 'Instagram', href: '' },
    { name: 'YouTube', href: '' },
  ] as { name: string; href: string }[],
};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.pin}`;
