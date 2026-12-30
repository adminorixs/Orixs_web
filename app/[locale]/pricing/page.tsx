'use client';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/components/FooterSection';
import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
// 2026-12-13: FaShieldAlt, FaHardHat, FaFilm, FaGraduationCap were the closed apps' tab icons (see navTabs).
// import { FaBriefcase, FaShieldAlt, FaHardHat, FaFilm, FaGraduationCap, FaEye, FaEyeSlash } from 'react-icons/fa';
import { FaBriefcase, FaEye, FaEyeSlash } from 'react-icons/fa';
// import { Listbox } from '@headlessui/react'; // 2026-12-13: the currency picker is a two-option switch now
import { usePricing } from '@/hooks/api/usePricing';
import { useMutation, useQuery } from '@tanstack/react-query';
import { handlePricing } from '@/lib/api/tanstack/pricingApi';
// 2026-12-22: the sign-up form (components/form/pricingForm) is on its own page now, not in a Modal here.
import { pricingSignUpHref } from '@/components/pricing/PricingSignUp';
import PlanIncludes from '@/components/pricing/PlanIncludes';
import PlanAddons from '@/components/pricing/PlanAddons';
import { convertApiToPricingData } from '@/lib/utils/convertApiToPricingData';
import { PlatformPricing } from '@/lib/interface/pricing';
import { amountText, pickCurrency, soldCurrencies } from '@/lib/utils/currency';
import { handlePartner } from '@/lib/api/tanstack/partnerApi';
import { ArrowRight, Bot, Check, CircleOff, User } from 'lucide-react';
import PageLoader from '@/components/loader/PageLoader';
import { PricingPlan } from '@/lib/interface/pricing';
import { copilotEventBus } from '@/lib/copilot/eventBus';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
// Define types
// interface PricingPlan {
//   maxUserLimit: any;
//   trialDays: any;
//   freeTrial: any;
//   recommended: string;
//   title: string;
//   price: string;
//   features: string[];
//   cta: string;
//   highlight?: boolean;
//   description?: string;
//   discount?: number;
//   discountType?: 'percentage' | 'fixed' | 'none'; // Type for discount
// }
export interface Plan {
  pricing: any;
  id: number;
  name: string;
  display_name: string;
  description: string;
  plan_type: string;
  min_licenses: number;
  max_licenses: number;
  monthly_amounts: CurrencyAmount[];
  yearly_amounts: CurrencyAmount[];
  currency: Currency;
  feature: string[];
}


export interface CurrencyAmount {
  currency_id: number;
  currency_code: string;
  currency_name: string;
  currency_symbol: string;
  amount: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
}
// interface PlatformPricing {
//   platform: {
//     id: number;
//     name: string; // e.g., "rini-insurance", "scene-one"
//     description: string;
//   };
//   plans: Plan[];
// }

type TabKey = 'RINI' | 'Insurance' | 'Construction' | 'Scene One' | 'Intern Africa';

const navTabs: { key: TabKey; name: string; icon: JSX.Element }[] = [
  { key: 'RINI', name: 'Orixs', icon: <FaBriefcase className="text-xl sm:text-2xl md:text-3xl text-purple-500" /> },
  // Closed 2026-12-13: only the Orixs app is published, so the other apps' pricing tabs are hidden.
  // Master stops listing their plans too. To reopen one, uncomment its tab here.
  // { key: 'Insurance', name: 'Insurance', icon: <FaShieldAlt className="text-2xl md:text-3xl text-purple-500" /> },
  // { key: 'Intern Africa', name: 'Intern Africa', icon: <FaGraduationCap className="text-2xl md:text-3xl text-purple-500" /> },
  // { key: 'Construction', name: 'Construction', icon: <FaHardHat className="text-2xl md:text-3xl text-purple-500" /> },
  // { key: 'Scene One', name: 'Scene One', icon: <FaFilm className="text-2xl md:text-3xl text-purple-500" /> },
];


function extractFeatures(plan: Plan, tab: string): string[] {
  switch (tab) {
    case 'RINI':
      return [
        'Centralized Administration',
        'HR, Payroll & Recruitment',
        'Project Management',
        'Finance',
        'Document Centre',
        'CRM',
        'Campaigns & Forms',
        'Commerce',
        'Travel Planner',
        'Communication Suite',
        'Real Time Dashboards & Reports',
        'Video Conferencing',
      ];
    case 'Insurance':
      return [
        'Dashboard',
        'Profile Management',
        'Shift Schedule & Calendar',
        'Leads',
        'Insurance Plans (Products)',
        'Proposals & Quotes',
        'Clients',
        'Finance',
        'Document Centre & Notice Board',
        'Tickets & Tasks',
        'HR Tools',
        'Reports You Can Count On',
        'Admin & Settings',
      ];
    case 'Construction':
      return [
        'Dashboard',
        'Profile',
        'Projects',
        'Tasks',
        'Tickets',
        'Human Resources',
        'Vendors',
        'BOQ',
        'Technical Details',
        'Files',
        'Projections',
        'Finance',
        'Tenders',
        'Document Centre',
        'Reports',
        'Settings',
      ];
    case 'Scene One':
      return [
        'Studio Dashboard',
        'Casting Lounge',
        'Studio Dashboard',
        'Casting Desk',
        'Casting Crew',
        'Bookings & Box Office',
        'Contracts & Documents',
        'Scene Settings',
        'Support Tickets',
      ];
    case 'Intern Africa':
      return [
        'Role-Based Dashboards',
        'Structured Profile Format',
        'Granular Permissions',
        'Plan Tracking',
        'Seamless Signup Flows',
        'Bookings & Box Office',
        'Contracts & Documents',
        'Scene Settings',
        'Support Tickets',
      ];
    default:
      return [];
  }
}




// const pricingData: Record<TabKey, PricingPlan[]> = {
//   Orixs: [
//     {
//       title: 'Startup Plan',
//       description: 'Perfect For growing startups & small teams',
//       price: '$19/mo',
//       features: [
//         'Centralized Administration',
//         'HR, Payroll & Recruitment',
//         'Project Management',
//         'Finance',
//         'Document Centre',
//         'CRM',
//         'Campaigns & Forms',
//         'Commerce',
//         'Travel Planner',
//         'Communication Suite',
//         'Real Time Dashboards & Reports',
//         'Video Conferencing',
//       ],
//       cta: 'Get Started',
//     },
//     {
//       title: 'Business Pro',
//       description: 'Ideal for established businesses & larger teams',
//       price: '$49/mo',
//       features: [
//         'Centralized Administration',
//         'HR, Payroll & Recruitment',
//         'Project Management',
//         'Finance',
//         'Document Centre',
//         'CRM',
//         'Campaigns & Forms',
//         'Commerce',
//         'Travel Planner',
//         'Communication Suite',
//         'Real Time Dashboards & Reports',
//         'Video Conferencing',
//       ],
//       cta: 'Get Started',
//       highlight: true,
//     },
//     {
//       title: 'Enterprise',
//       price: 'Custom',
//       description: 'Tailored solutions for larger organizations',
//       features: [],
//       cta: 'Get Started',
//     },
//   ],
//   Insurance: [
//     {
//       title: 'Startup Plan',
//       description: 'Perfect For growing startups & small teams',
//       price: '$29/mo',
//       features: [
//         'Dashboard',
//         'Profile Management',
//         'Shift Schedule & Calendar',
//         'Leads',
//         'Insurance Plans (Products)',
//         'Proposals & Quotes',
//         'Clients',
//         'Finance',
//         'Document Centre & Notice Board',
//         'Tickets & Tasks',
//         'HR Tools',
//         'Reports You Can Count On',
//         'Admin & Settings',
//       ],
//       cta: 'Get Started',
//     },
//     {
//       title: 'Business Pro',
//       description: 'Ideal for established businesses & larger teams',
//       price: '$79/mo',
//       features: [
//         'Dashboard',
//         'Profile Management',
//         'Shift Schedule & Calendar',
//         'Leads',
//         'Insurance Plans (Products)',
//         'Proposals & Quotes',
//         'Clients',
//         'Finance',
//         'Document Centre & Notice Board',
//         'Tickets & Tasks',
//         'HR Tools',
//         'Reports You Can Count On',
//         'Admin & Settings',
//       ],
//       cta: 'Get Started',
//       highlight: true,
//     },
//     {
//       title: 'Enterprise',
//       price: 'Custom',
//       description: 'Tailored solutions for larger organizations',
//       features: [],
//       cta: 'Get Started',
//     },
//   ],
//   Construction: [
//     {
//       title: 'Startup Plan',
//       description: 'Perfect For growing startups & small teams',
//       price: '$39/mo',
//       features: [
//         'Dashboard',
//         'Profile',
//         'Projects',
//         'Tasks',
//         'Tickets',
//         'Human Resources',
//         'Vendors',
//         'BOQ',
//         'Technical Details',
//         'Files',
//         'Projections',
//         'Finance',
//         'Tenders',
//         'Document Centre',
//         'Reports',
//         'Settings',
//       ],
//       cta: 'Get Started',
//     },
//     {
//       title: 'Business Pro',
//       description: 'Ideal for established businesses & larger teams',
//       price: '$99/mo',
//       features: [
//         'Dashboard',
//         'Profile',
//         'Projects',
//         'Tasks',
//         'Tickets',
//         'Human Resources',
//         'Vendors',
//         'BOQ',
//         'Technical Details',
//         'Files',
//         'Projections',
//         'Finance',
//         'Tenders',
//         'Document Centre',
//         'Reports',
//         'Settings',
//       ],
//       cta: 'Get Started',
//       highlight: true,
//     },
//     {
//       title: 'Enterprise',
//       price: 'Custom',
//       description: 'Tailored solutions for larger organizations',
//       features: [],
//       cta: 'Get Started',
//     },
//   ],
//   'Scene One': [
//     {
//       title: 'Startup Plan',
//       description: 'Perfect For growing startups & small teams',
//       price: '$25/mo',
//       features: [
//         'Studio Dashboard',
//         'Casting Lounge',
//         'Studio Dashboard',
//         'Casting Desk',
//         'Casting Crew',
//         'Bookings & Box Office',
//         'Contracts & Documents',
//         'Scene Settings',
//         'Support Tickets',
//       ],
//       cta: 'Get Started',
//     },
//     {
//       title: 'Business Pro',
//       description: 'Ideal for established businesses & larger teams',
//       price: '$59/mo',
//       features: [
//         'Studio Dashboard',
//         'Casting Lounge',
//         'Studio Dashboard',
//         'Casting Desk',
//         'Casting Crew',
//         'Bookings & Box Office',
//         'Contracts & Documents',
//         'Scene Settings',
//         'Support Tickets',
//       ],
//       cta: 'Get Started',
//       highlight: true,
//     },
//     {
//       title: 'Enterprise',
//       price: 'Custom',
//       description: 'Tailored solutions for larger organizations',
//       features: [],
//       cta: 'Get Started',
//     },
//   ],
//   'Intern Africa': [
//     {
//       title: 'Startup Plan',
//       description: 'Perfect For growing startups & small teams',
//       price: '$9/mo',
//       features: [
//         'Role-Based Dashboards',
//         'Structured Profile Format',
//         'Granular Permissions',
//         'Plan Tracking',
//         'Seamless Signup Flows',
//         'Bookings & Box Office',
//         'Contracts & Documents',
//         'Scene Settings',
//         'Support Tickets',
//       ],
//       cta: 'Get Started',
//     },
//     {
//       title: 'Business Pro',
//       description: 'Ideal for established businesses & larger teams',
//       price: '$99/mo',
//       features: [
//         'Role-Based Dashboards',
//         'Structured Profile Format',
//         'Granular Permissions',
//         'Plan Tracking',
//         'Seamless Signup Flows',
//         'Bookings & Box Office',
//         'Contracts & Documents',
//         'Scene Settings',
//         'Support Tickets',
//       ],
//       cta: 'Get Started',
//       highlight: true,
//     },
//     {
//       title: 'Enterprise',
//       price: 'Custom',
//       description: 'Tailored solutions for larger organizations',
//       features: [
//         'Role-Based Dashboards',
//         'Structured Profile Format',
//         'Granular Permissions',
//         'Plan Tracking',
//         'Seamless Signup Flows',
//         'Bookings & Box Office',
//         'Contracts & Documents',
//         'Scene Settings',
//         'Support Tickets',
//       ],
//       cta: 'Get Started',
//     },
//   ],
// };

// Box dimensions for each module
const boxDimensions: Record<TabKey, string> = {
  RINI: 'min-h-[420px] w-full',
  Insurance: 'min-h-[420px] w-full',
  'Intern Africa': 'min-h-[420px] w-full',
  Construction: 'min-h-[420px] w-full',
  'Scene One': 'min-h-[420px] w-full',
};

export default function PricingPage() {
  const t = useTranslations('Pricing');
  const router = useRouter();
  // Plan names, descriptions and feature lists come from the billing API and are shown as authored; known
  // platform feature labels are looked up in the dictionary and fall back to the original text.
  const tf = (label: string) => {
    const key = 'features.' + label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return t.has(key) ? t(key) : label;
  };
  const tabLabel = (tab: { key: TabKey; name: string }) => (tab.key === 'Insurance' ? t('tabs.insurance') : tab.key === 'Construction' ? t('tabs.construction') : tab.name);
  const [activeTab, setActiveTab] = useState<TabKey>('RINI');
  const [showFormModal, setShowFormModal] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<Record<TabKey, 'monthly' | 'yearly'>>({
    RINI: 'monthly',
    Insurance: 'monthly',
    Construction: 'monthly',
    'Scene One': 'monthly',
    'Intern Africa': 'monthly',
  });
  const [licenseCounts, setLicenseCounts] = useState<Record<TabKey, string>>({
    RINI: '1',
    Insurance: '1',
    Construction: '1',
    'Scene One': '1',
    'Intern Africa': '1',
  });
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [pricingData, setPricingData] = useState<Record<string, PricingPlan[]>>({});
  const [pricingFormData, setPricingFormData] = useState({
    companyEmail: '',
    mobileNumber: '',
    country: '',
    state: '',
    pincode: '',
    timezone: 'Asia/Kolkata',
    website: '',
    countryCode:'',
    password: '',
  });
  const {data,isSuccess,isLoading} = usePricing();
  // 2026-12-30: the visitor's own choice, or ?currency= in the address; until then the currency of their country.
  const [chosenCurrency, setChosenCurrency] = useState<string | null>(null);
  useEffect(() => setChosenCurrency(new URLSearchParams(window.location.search).get('currency')), []);
  const currencies = useMemo(() => soldCurrencies(data, activeTab), [data, activeTab]);
  const currency = useMemo(() => pickCurrency(currencies, chosenCurrency), [currencies, chosenCurrency]);

  // Before the modal and main input fields, define selectedTab
  const selectedTab = selectedPlan ? (selectedPlan?.title as TabKey) : activeTab;
  // Helper to get numeric license count for active tab
  const getLicenseCount = (tab: TabKey) => {
    const count = parseInt(licenseCounts[tab]);
    return isNaN(count) ? 1 : Math.max(1, Math.min(100, count));
  };

  // Handler for license count changes
  const handleLicenseCountChange = (tab: TabKey, value: string) => {
    if (value === '' || /^\d+$/.test(value)) {
      setLicenseCounts(prev => ({ ...prev, [tab]: value }));
    }
  };

  // Handler for license count blur
  const handleLicenseCountBlur = (tab: TabKey) => {
    setLicenseCounts(prev => ({ ...prev, [tab]: getLicenseCount(tab).toString() }));
  };

  // Add increment/decrement handlers for licenses
  const incrementLicenses = (tab: TabKey) => {
    const currentCount = getLicenseCount(tab);
    if (currentCount < 100) {
      setLicenseCounts(prev => ({ ...prev, [tab]: (currentCount + 1).toString() }));
    }
  };
  const decrementLicenses = (tab: TabKey) => {
    const currentCount = getLicenseCount(tab);
    if (currentCount > 1) {
      setLicenseCounts(prev => ({ ...prev, [tab]: (currentCount - 1).toString() }));
    }
  };

  // Prevent wheel scrolling
  const preventScroll = (e: React.WheelEvent) => {
    e.preventDefault();
  };

  // Helper to convert price number to display string with currency
  // Deprecated: use getDiscountedYearlyPriceV2 instead
  // function getDiscountedYearlyPrice(price: number, discount = 0.2) {
  //   const yearlyPrice = price * 12;
  //   return yearlyPrice * (1 - discount);
  // }

  // Master sends a fixed yearly discount as 'value' (Orixs plans: 2 months free) and older plans as 'fixed'.
  const isFixedDiscount = (discountType?: string) => discountType === 'fixed' || discountType === 'value';

  // Updated: support dynamic discount and type
  function getDiscountedYearlyPriceV2(price: number, discount: number = 0, discountType: string = 'none') {
    const yearlyPrice = price * 12;
    if (discountType === 'percentage' || discountType === 'percent') {
      return yearlyPrice * (1 - (discount / 100));
    } else if (isFixedDiscount(discountType)) {
      return yearlyPrice - Number(discount);
    }
    return yearlyPrice;
  }

  function formatPrice(basePrice: number, rate: any, symbol: string, licenses: number = 1, discount?: number, discountType?: string) {
    if (basePrice === 0) return t('price.custom');
    let total = basePrice;
    let suffix = t('price.perMonth');
    if (billingPeriod[activeTab] === 'yearly') {
      total = getDiscountedYearlyPriceV2(basePrice, discount, discountType);
      suffix = t('price.perYear');
    }
    return `${symbol}${total.toFixed(2)}${suffix}`;
  }

  function formatPerLicenseText(price: number, symbol: string, billing: 'monthly' | 'yearly', discount?: number, discountType?: string) {
    if (billing === 'yearly') {
      const discounted = getDiscountedYearlyPriceV2(price, discount, discountType);
      let discountText = '';
      if (discount && discount > 0) {
        if (discountType === 'percentage' || discountType === 'percent') {
          discountText = ` (${discount}% off)`;
        } else if (discountType === 'fixed') {
          discountText = ` (${symbol}${discount} off)`;
        }
      }
      return `${symbol}${discounted.toFixed(2)} per license/year${discountText}`;
    }
    return `${symbol}${price.toFixed(2)} per license/month`;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPricingFormData(prev => ({ ...prev, [name]: value }));
  };
  // Mobile number validation by country code
  function validateMobileNumber(countryCode: string, mobileNumber: string) {
    if (!mobileNumber) return false;
    if (countryCode === '+91') {
      // India: 10 digits, starts with 6-9
      return /^([6-9][0-9]{9})$/.test(mobileNumber);
    } else if (countryCode === '+1') {
      // US: 10 digits
      return /^\d{10}$/.test(mobileNumber);
    } else if (countryCode === '+44') {
      // UK: 10 or 11 digits
      return /^\d{10,11}$/.test(mobileNumber);
    } else if (countryCode === '+27') {
      // South Africa: 9 digits
      return /^\d{9}$/.test(mobileNumber);
    }
    // Default: at least 6 digits
    return /^\d{6,}$/.test(mobileNumber);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate mobile number
    const { countryCode = '', mobileNumber = '' } = pricingFormData;
    if (!validateMobileNumber(countryCode, mobileNumber)) {
      alert(t('errors.invalidMobile'));
      return;
    }

    const payload = {
      billingPeriod: billingPeriod[activeTab],
      ...pricingFormData,
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/master-clients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Failed to submit');

      const result = await response.json();
      console.log('Submission successful:', result);

      // Reset or close modal
      setShowFormModal(false);
    } catch (error) {
      console.error('Submission error:', error);
      alert(t('errors.submit'));
    }
  };

  useEffect(() => {
    if (isSuccess && data && Array.isArray(data) && data.length > 0 && 'platform' in data[0]) {
      const result = convertApiToPricingData(data as PlatformPricing[], currency.code) as Record<string, PricingPlan[]>;
      setPricingData(result);
    }

  }, [isSuccess, data, currency.code]);

  useEffect(() => {
    return copilotEventBus.on('switchTab', ({ tabGroup, tabValue }) => {
      if (tabGroup === 'pricing-platform' && navTabs.some((tab) => tab.key === tabValue)) {
        setActiveTab(tabValue as TabKey);
      }
      if (tabGroup === 'pricing-billing' && (tabValue === 'monthly' || tabValue === 'yearly')) {
        setBillingPeriod(prev => ({ ...prev, [activeTab]: tabValue }));
      }
    });
  }, [activeTab]);

  useEffect(() => {
    return copilotEventBus.on('filterChange', ({ currency: nextCurrency, billingPeriod: nextBillingPeriod }) => {
      if (nextCurrency) setChosenCurrency(nextCurrency);
      if (nextBillingPeriod === 'monthly' || nextBillingPeriod === 'yearly') {
        setBillingPeriod(prev => ({ ...prev, [activeTab]: nextBillingPeriod }));
      }
    });
  }, [activeTab]);

  // 2026-12-22: a plan opens its sign-up form on its own page (/pricing/sign-up). It was a popup here, and a click
  // outside the popup closed it and lost everything typed.
  const signUpHref = (plan: PricingPlan) =>
    pricingSignUpHref(plan, activeTab, currency.code, billingPeriod[activeTab], getLicenseCount(activeTab));
  const handlePricingModal = (plan:PricingPlan) =>{
    router.push(signUpHref(plan));
  }

  // Consistent box sizing for all tabs
  const boxClass =
    'flex flex-col rounded-2xl shadow-lg border transition-transform md:hover:scale-105 bg-white px-6 py-8 items-center text-center';

  // ---- Redesign 2026-12-13 ------------------------------------------------------------------------------------
  // The plan cards use the Orixs site palette (navy #102a3f, green #017f58, mint #e6f5ef). The recommended plan,
  // or else the middle one, is featured in navy. Plan data, the copilot hooks (data-copilot-*) and the sign-up form
  // are unchanged. The previous purple layout is in git history before this change.
  const currencySymbol = currency.symbol;
  const priceParts = (plan: PricingPlan) => {
    const base = Number(plan.price);
    // 2026-12-13: a plan without a price reads "Request for quote" (was t('price.custom'), "Custom").
    if (!(base > 0)) return { amount: t('price.quote'), suffix: '', fullYearly: null as string | null };
    if (billingPeriod[activeTab] === 'yearly') {
      const total = getDiscountedYearlyPriceV2(base, plan.discount, plan.discountType);
      return {
        amount: `${currencySymbol}${amountText(total)}`,
        suffix: t('price.perYear'),
        fullYearly: total < base * 12 ? `${currencySymbol}${amountText(base * 12)}` : null,
      };
    }
    return { amount: `${currencySymbol}${amountText(base)}`, suffix: t('price.perMonth'), fullYearly: null as string | null };
  };
  const discountLabel = (plan: PricingPlan) => {
    if (!plan.discount || plan.discount <= 0) return null;
    if (plan.discountType === 'percentage' || plan.discountType === 'percent') return t('discount.percent', { value: plan.discount });
    if (isFixedDiscount(plan.discountType)) return t('discount.fixed', { value: `${currencySymbol}${amountText(Number(plan.discount))}` });
    return null;
  };
  const limitText = (value: number | string | null | undefined) => (String(value) === 'Unlimited' ? t('unlimited') : String(value));
  // Priced plans first. A plan with no price (Enterprise) becomes a "Contact sales" card; it used
  // to be hidden. With no priced plan at all the "No plans" message shows, as before.
  const plansForTab = pricingData[activeTab] ?? [];
  const pricedPlans = plansForTab.filter((plan) => Number(plan.price) > 0);
  const contactPlans = plansForTab.filter((plan) => !(Number(plan.price) > 0));
  const visiblePlans = pricedPlans.length ? [...pricedPlans, ...contactPlans] : [];
  const featuredTitle = (visiblePlans.find((plan) => plan.recommended === 'Yes') ?? visiblePlans.find((plan) => plan.highlight))?.title;
  // 2026-12-29: four plans beside each other on a wide screen, two by two on a laptop or tablet.
  const manyPlans = visiblePlans.length >= 4;
  const gridCols = manyPlans ? 'md:grid-cols-2 xl:grid-cols-4 max-w-4xl xl:max-w-none' : visiblePlans.length === 3 ? 'md:grid-cols-3 max-w-6xl' : visiblePlans.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'max-w-md';
  const segmentClass = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58] ${
      active ? 'bg-[#017f58] text-white shadow-sm' : 'text-slate-600 hover:text-[#102a3f]'
    }`;

  return (
    <main className="flex min-h-screen flex-col bg-[#f8fbfc] pt-20">
      <Navbar />
      <section data-copilot-section="pricing-plans" className="mx-auto flex w-full min-w-0 max-w-[90rem] flex-1 flex-col items-center px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('eyebrow')}</p>
        <h1 className="mt-4 max-w-3xl text-center text-4xl font-semibold leading-[1.1] text-[#102a3f] sm:text-5xl">{t('title')}</h1>
        <p className="mt-5 max-w-2xl text-center text-lg leading-8 text-slate-600">{t('subtitle')}</p>

        {/* Billing period and currency are two-option switches. The currency one shows only while master sells more than one. */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <div data-copilot-id="pricing-billing" role="radiogroup" aria-label={t('billing')} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {(['monthly', 'yearly'] as const).map((period) => (
              <button
                key={period}
                type="button"
                role="radio"
                aria-checked={billingPeriod[activeTab] === period}
                onClick={() => {
                  setBillingPeriod(prev => ({ ...prev, [activeTab]: period }));
                  copilotEventBus.emit('filterChange', { filterGroup: 'pricing', currency: currency.code, billingPeriod: period });
                }}
                className={segmentClass(billingPeriod[activeTab] === period)}
              >
                {t(period)}
              </button>
            ))}
          </div>
          {currencies.length > 1 && (
            <div data-copilot-id="pricing-currency" role="radiogroup" aria-label={t('currency')} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
              {currencies.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  role="radio"
                  aria-checked={currency.code === item.code}
                  onClick={() => {
                    setChosenCurrency(item.code);
                    copilotEventBus.emit('filterChange', { filterGroup: 'pricing', currency: item.code, billingPeriod: billingPeriod[activeTab] });
                  }}
                  className={segmentClass(currency.code === item.code)}
                >
                  <span dir="ltr">{`${item.code} (${item.symbol.trim()})`}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2026-12-13: only the Orixs app is published, so its single "Orixs" tab box is not shown. The switcher comes
            back by itself if a second platform is reopened in navTabs. */}
        {navTabs.length > 1 && (
          <div data-copilot-id="pricing-platform-tabs" className="mt-6 w-full max-w-4xl overflow-x-auto scrollbar-hide">
            <div className="mx-auto flex w-fit min-w-max gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
              {navTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    copilotEventBus.emit('switchTab', { tabGroup: 'pricing-platform', tabValue: tab.key });
                  }}
                  className={segmentClass(activeTab === tab.key)}
                >
                  {tabLabel(tab)}
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && <PageLoader />}

        {!isLoading && visiblePlans.length === 0 ? (
          <div className="mt-14 flex w-full max-w-xl flex-col items-center gap-3 rounded-[28px] border border-slate-200 bg-white p-8 text-center">
            <CircleOff className="h-12 w-12 text-[#017f58]/60" strokeWidth={1.5} />
            <h3 className="text-lg font-semibold text-[#102a3f]">{t('noPlans.title')}</h3>
            <p className="max-w-md text-sm text-slate-500">{t('noPlans.description')}</p>
          </div>
        ) : (
          <div className={`mt-14 grid w-full grid-cols-1 items-stretch gap-6 ${manyPlans ? 'md:gap-y-10 xl:gap-5' : 'lg:gap-8'} ${gridCols}`}>
            {visiblePlans.map((plan) => {
              const featured = plan.title === featuredTitle;
              const isContact = !(Number(plan.price) > 0);
              const price = priceParts(plan);
              const discount = billingPeriod[activeTab] === 'yearly' && !isContact ? discountLabel(plan) : null;
              const features = Array.isArray(plan.features)
                ? plan.features.filter((feature): feature is string => typeof feature === 'string' && feature.trim() !== '')
                : [];
              // 2026-12-14: Orixs plans list every limit and module from master; older plans keep the chips and features.
              const limitRows = Array.isArray(plan.limitRows) && plan.limitRows.length > 0 ? plan.limitRows : null;
              const muted = featured ? 'text-slate-300' : 'text-slate-500';
              const chipClass = `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                featured ? 'bg-white/10 text-slate-100' : 'bg-[#e6f5ef] text-[#17405f]'
              }`;
              const ctaClass = `mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58] ${
                featured ? 'bg-[#017f58] text-white hover:bg-[#01694a]' : 'bg-[#102a3f] text-white hover:bg-[#17405f]'
              }`;

              return (
                <div
                  key={plan.title}
                  data-copilot-plan-id={String(plan.planId ?? plan.title)}
                  data-copilot-plan-name={String(plan.title).toLowerCase()}
                  onClick={isContact ? undefined : () => handlePricingModal(plan)}
                  className={`relative flex flex-col rounded-[28px] p-7 text-start transition-all duration-200 sm:p-8 ${manyPlans ? 'xl:p-6' : ''} ${isContact ? '' : 'cursor-pointer'} ${
                    featured
                      ? 'bg-[#102a3f] text-white shadow-2xl shadow-[#102a3f]/20 ring-2 ring-[#017f58] ' + (manyPlans ? 'xl:-translate-y-3' : 'md:-translate-y-3')
                      : 'border border-slate-200 bg-white text-[#102a3f] shadow-sm hover:-translate-y-1 hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold">{plan.title}</h2>
                    {plan.recommended === 'Yes' && (
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${featured ? 'bg-[#017f58] text-white' : 'bg-[#e6f5ef] text-[#017f58]'}`}>
                        {t('recommended')}
                      </span>
                    )}
                  </div>
                  {plan.description && (
                    <div className={`mt-2 text-sm leading-6 ${manyPlans ? 'xl:min-h-[3rem]' : ''} ${muted}`} dangerouslySetInnerHTML={{ __html: plan.description }} />
                  )}

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                    {isContact ? (
                      <span className="text-3xl font-semibold leading-tight tracking-tight">{price.amount}</span>
                    ) : (
                      <span dir="ltr" className={`text-5xl font-semibold tracking-tight ${manyPlans ? 'xl:text-4xl' : ''}`}>{price.amount}</span>
                    )}
                    {price.suffix && <span className={`text-base font-medium ${muted}`}>{price.suffix}</span>}
                  </div>
                  {(price.fullYearly || discount) && (
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      {price.fullYearly && <span dir="ltr" className={`line-through ${muted}`}>{price.fullYearly}</span>}
                      {discount && (
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${featured ? 'bg-white/10 text-[#b9ebd5]' : 'bg-[#e6f5ef] text-[#017f58]'}`}>
                          {discount}
                        </span>
                      )}
                    </div>
                  )}

                  {isContact ? (
                    <Link
                      href={`/contact-sales?plan=${encodeURIComponent(plan.planKey ?? 'enterprise')}&currency=${currency.code}&source=pricing`}
                      className={ctaClass}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {t('contactSales')}
                      <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />
                    </Link>
                  ) : (
                    <Link
                      href={signUpHref(plan)}
                      className={ctaClass}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 2026-12-13: trial plans say "TRY FOR FREE" (was t('trial.tryFree', { days }), "Try 3 Days Free"). */}
                      {plan.freeTrial ? <span className="uppercase tracking-wide">{t('trial.tryForFree')}</span> : t('cta')}
                      <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />
                    </Link>
                  )}
                  {/* 2026-12-30: how long the trial is (master's number_of_days). */}
                  {!isContact && plan.freeTrial && plan.trialDays > 0 ? (
                    <p className={`mt-3 text-center text-sm font-medium ${featured ? 'text-[#b9ebd5]' : 'text-[#017f58]'}`}>{t('trial.note', { days: plan.trialDays })}</p>
                  ) : null}

                  {!limitRows && (plan.maxUserLimit || plan.aiCreditsLimit) ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {plan.maxUserLimit ? (
                        <span className={chipClass}>
                          <User aria-hidden="true" className="h-3.5 w-3.5" />
                          {t('userLimit')}: {limitText(plan.maxUserLimit)}
                        </span>
                      ) : null}
                      {plan.aiCreditsLimit ? (
                        <span className={chipClass}>
                          <Bot aria-hidden="true" className="h-3.5 w-3.5" />
                          {t('aiCredits')}: {limitText(plan.aiCreditsLimit)}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className={`my-6 h-px ${featured ? 'bg-white/10' : 'bg-slate-200'}`} />

                  {limitRows ? (
                    <PlanIncludes
                      limits={limitRows}
                      modules={plan.moduleRows}
                      featured={featured}
                      freeTrial={plan.freeTrial}
                      addonTargets={(plan.addonRows ?? []).filter((a) => a.kind === 'limit' && a.prices?.[currency.code] > 0).map((a) => a.target)}
                    />
                  ) : features.length > 0 ? (
                    <div className="flex-grow">
                      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${featured ? 'text-[#b9ebd5]' : 'text-[#1f567d]'}`}>{t('featuresTitle')}</p>
                      <ul className="mt-4 space-y-3 text-sm">
                        {features.map((feature, i) => (
                          <li key={`${feature}-${i}`} className="flex items-start gap-3">
                            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${featured ? 'bg-[#017f58] text-white' : 'bg-[#e6f5ef] text-[#017f58]'}`}>
                              <Check aria-hidden="true" size={12} strokeWidth={3} />
                            </span>
                            <span className={featured ? 'text-slate-100' : 'text-slate-600'}>{tf(feature)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className={`flex-grow text-sm ${muted}`}>
                      <p className="font-semibold">{t('noFeatures.title')}</p>
                      <p className="mt-1 text-xs">{t('noFeatures.description')}</p>
                    </div>
                  )}

                  {!limitRows && plan.freeTrial && (plan.freeTrialUserLimit || plan.freeTrialAiCreditLimit) ? (
                    <div className={`mt-6 rounded-2xl p-4 text-xs ${featured ? 'bg-white/5 text-slate-200' : 'bg-[#f8fbfc] text-slate-600'}`}>
                      <p className="font-semibold">{t('trial.includes')}</p>
                      <div className="mt-2 flex flex-wrap gap-4">
                        {plan.freeTrialUserLimit ? (
                          <span className="inline-flex items-center gap-1.5">
                            <User aria-hidden="true" className="h-3.5 w-3.5 text-[#017f58]" />
                            {t('trial.users', { count: plan.freeTrialUserLimit })}
                          </span>
                        ) : null}
                        {plan.freeTrialAiCreditLimit ? (
                          <span className="inline-flex items-center gap-1.5">
                            <Bot aria-hidden="true" className="h-3.5 w-3.5 text-[#017f58]" />
                            {t('trial.credits', { count: plan.freeTrialAiCreditLimit })}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
        {/* 2026-12-18: add-ons a paid plan can buy on top, priced per month in the chosen currency. */}
        {visiblePlans.length > 0 ? <PlanAddons plans={visiblePlans} currency={currency} /> : null}
      </section>
      <FooterSection />
      {/* 2026-12-22: the Business Details form popup that was here is the /pricing/sign-up page now. */}
    </main>
  );
} 
