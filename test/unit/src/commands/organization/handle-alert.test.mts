import { beforeEach, describe, expect, it, vi } from 'vitest'

import { fetchAlert } from '../../../../../src/commands/organization/fetch-alert.mts'
import { handleAlert } from '../../../../../src/commands/organization/handle-alert.mts'
import { outputAlert } from '../../../../../src/commands/organization/output-alert.mts'

vi.mock('../../../../../src/commands/organization/fetch-alert.mts', () => ({
  fetchAlert: vi.fn(),
}))
vi.mock('../../../../../src/commands/organization/output-alert.mts', () => ({
  outputAlert: vi.fn(),
}))

describe('handleAlert', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetches and outputs an alert', async () => {
    const result = { ok: true, data: { id: 'SOCKET-EXAMPLE-123' } }
    vi.mocked(fetchAlert).mockResolvedValue(result)
    vi.mocked(outputAlert).mockResolvedValue()

    await handleAlert('example', 'SOCKET-EXAMPLE-123', 'json')

    expect(fetchAlert).toHaveBeenCalledWith('example', 'SOCKET-EXAMPLE-123')
    expect(outputAlert).toHaveBeenCalledWith(result, 'json')
  })
})
