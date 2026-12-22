import { getDefaultApiBaseUrl, queryApiSafeJson } from '../../utils/api.mts'

import type { CResult } from '../../types.mts'

export async function fetchAlert(
  orgSlug: string,
  alertItemKey: string,
): Promise<CResult<unknown>> {
  const path = `/v1/orgs/${encodeURIComponent(orgSlug)}/alerts/${encodeURIComponent(alertItemKey)}`
  return await queryApiSafeJson(
    new URL(path, getDefaultApiBaseUrl()).toString(),
    'organization alert details',
    'organization:alert',
    { authorization: 'bearer' },
  )
}
