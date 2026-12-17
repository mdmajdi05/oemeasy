'use server';

import { revalidatePath } from 'next/cache';
import {
  clearSeoSessionCookie,
  isAuthorizedSeoEmail,
  isSeoAuthConfigured,
  setSeoSessionCookie,
  verifySeoPasscode,
} from '@/lib/seo-auth';

export interface SeoAuthActionState {
  authenticated: boolean;
  error: string | null;
}

export async function authenticateSeoAuditAction(
  _prevState: SeoAuthActionState,
  formData: FormData
): Promise<SeoAuthActionState> {
  if (!isSeoAuthConfigured()) {
    return {
      authenticated: false,
      error:
        'SEO Details access is locked because SEO_AUDIT_ACCESS_KEY is not configured on this server.',
    };
  }

  const email = String(formData.get('email') ?? '').trim();
  const accessKey = String(formData.get('accessKey') ?? '');

  if (!email) {
    return { authenticated: false, error: 'Authorized corporate email is required.' };
  }

  if (!isAuthorizedSeoEmail(email)) {
    return {
      authenticated: false,
      error:
        'This account is not authorized to view internal SEO audit data.',
    };
  }

  if (!verifySeoPasscode(accessKey)) {
    return { authenticated: false, error: 'Invalid access key.' };
  }

  await setSeoSessionCookie(email);
  revalidatePath('/seo-details');
  return { authenticated: true, error: null };
}

export async function signOutSeoAuditAction(): Promise<void> {
  await clearSeoSessionCookie();
  revalidatePath('/seo-details');
}
