import { beforeEach, describe, expect, it, vi } from 'vitest'

import { fetchAlert } from '../../../../../src/commands/organization/fetch-alert.mts'
import {
  getDefaultApiBaseUrl,
  queryApiSafeJson,
} from '../../../../../src/utils/api.mts'

vi.mock('../../../../../src/utils/api.mts', () => ({
  getDefaultApiBaseUrl: vi.fn(),
  queryApiSafeJson: vi.fn(),
}))

describe('fetchAlert', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getDefaultApiBaseUrl).mockReturnValue(
      'https://api.socket.dev/v0/',
    )
  })

  it('requests the v1 alert endpoint with encoded organization and alert keys', async () => {
    const result = { ok: true, data: { id: 'SOCKET-EXAMPLE-123' } }
    vi.mocked(queryApiSafeJson).mockResolvedValue(result)

    await expect(fetchAlert('example org', 'key/with space')).resolves.toBe(
      result,
    )

    expect(queryApiSafeJson).toHaveBeenCalledWith(
      'https://api.socket.dev/v1/orgs/example%20org/alerts/key%2Fwith%20space',
      'organization alert details',
      'organization:alert',
      { authorization: 'bearer' },
    )
  })
})
