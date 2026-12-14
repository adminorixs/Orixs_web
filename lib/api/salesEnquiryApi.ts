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

export type SalesEnquiryResult =
  | { ok: true; reference: string | null }
  | { ok: false; kind: 'validation'; errors: Record<string, string[]> }
  | { ok: false; kind: 'throttled' | 'failed' };

export async function sendSalesEnquiry(payload: SalesEnquiryPayload): Promise<SalesEnquiryResult> {
  try {
    const response = await axiosInstance.post('/sales-enquiries', payload, {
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
