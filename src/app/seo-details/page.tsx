import React from 'react';
import { buildSeoAuditReport } from '@/lib/seo-audit';
import { getAuthorizedSeoSession, isSeoAuthConfigured } from '@/lib/seo-auth';
import { SeoAuthGate } from '@/features/seo-details/components/seo-auth-gate';
import { SeoDetailsDashboard } from '@/features/seo-details/components/seo-details-dashboard';

export const dynamic = 'force-dynamic';

export default async function SeoDetailsPage() {
  const session = await getAuthorizedSeoSession();

  if (!session) {
    return <SeoAuthGate configured={isSeoAuthConfigured()} />;
  }

  const report = await buildSeoAuditReport();
  return (
    <SeoDetailsDashboard
      report={report}
      authorizedUser={{
        email: session.email,
        role: session.role,
      }}
    />
  );
}
