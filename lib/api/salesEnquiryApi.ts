import axiosInstance from '@/lib/config/axiosInstance';

/** What the "Contact sales" form sends to master (POST /api/sales-enquiries). Keys match App\Models\SalesEnquiry. */
export type SalesEnquiryPayload = {
  name: string;
  email: string;
  phone_code: string;
  phone: string;
  job_title?: string;
  company_name: string;
  country: string;
  company_size: string;
  requirements: string[];
  contact_method: string;
  contact_time?: string;
  message?: string;
  plan_key?: string;
  currency?: string;
  locale: string;
  source: string;
  consent: boolean;
  company_website: string;
};

/** What the home page's "Request a demo" form sends (POST /api/demo-requests). Keys match App\Models\DemoRequest. */
export type DemoRequestPayload = {
  name: string;
  email: string;
  phone_code: string;
  phone: string;
  company_name: string;
  country: string;
  company_size: string;
  requirements: string[];
  preferred_date?: string;
  contact_time: string;
  timezone?: string;
  message?: string;
  locale: string;
  consent: boolean;
  company_website: string;
};

export type SalesEnquiryResult =
  | { ok: true; reference: string | null }
  | { ok: false; kind: 'validation'; errors: Record<string, string[]> }
  | { ok: false; kind: 'throttled' | 'failed' };

export const sendSalesEnquiry = (payload: SalesEnquiryPayload) => postRequest('/sales-enquiries', payload);
export const sendDemoRequest = (payload: DemoRequestPayload) => postRequest('/demo-requests', payload);

async function postRequest(path: string, payload: SalesEnquiryPayload | DemoRequestPayload): Promise<SalesEnquiryResult> {
  try {
    const response = await axiosInstance.post(path, payload, {
      headers: { Accept: 'application/json' },
    });

    return { ok: true, reference: typeof response.data?.reference === 'string' ? response.data.reference : null };
  } catch (error: unknown) {
    const status = (error as { response?: { status?: number } }).response?.status;
    const data = (error as { response?: { data?: { errors?: Record<string, string[]> } } }).response?.data;

    if (status === 422 && data?.errors) {
      return { ok: false, kind: 'validation', errors: data.errors };
    }

    if (status === 429) {
      return { ok: false, kind: 'throttled' };
    }

    return { ok: false, kind: 'failed' };
  }
}
