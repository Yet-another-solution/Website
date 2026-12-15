/**
 * The legal details a Danish ApS has to show on its website. Kept in one place
 * so the footer, the contact page and the privacy policy cannot drift apart.
 */
export const company = {
  name: 'Y-A-S ApS',
  cvr: '45856186',
  // Public company record; every place that shows the CVR links to it.
  cvrUrl: 'https://firmaradar.dk/company/45856186',
  street: 'Bådebrogade 1',
  city: '6700 Esbjerg',
  email: 'contact@y-a-s.net',
} as const;
