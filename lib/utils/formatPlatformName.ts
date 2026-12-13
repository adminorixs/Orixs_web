// Returns the pricing page's tab key (TabKey in app/[locale]/pricing/page.tsx) for a master platform name.
// The Orixs tab's key is 'RINI' (its label is "Orixs"); returning the label left that tab empty.
export const formatPlatformName = (name: string): string => {
  switch (name.toLowerCase()) {
    case 'rini-insurance': return 'Insurance';
    case 'rini-dev': return 'RINI';
    case 'rini-intern-africa': return 'Construction';
    case 'rini-construction': return 'Scene One';
    case 'rini-talent': return 'Intern Africa';
    default: return name;
  }
};
