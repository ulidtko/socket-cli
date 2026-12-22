import { afterEach, describe, expect, it, vi } from 'vitest'

import { outputAlert } from '../../../../../src/commands/organization/output-alert.mts'
import { logger } from '../../../../../src/utils/logger.mts'

describe('outputAlert', () => {
  afterEach(() => {
    process.exitCode = undefined
    vi.restoreAllMocks()
  })

  it('prints alert details as formatted JSON for text output', async () => {
    const log = vi.spyOn(logger, 'log').mockImplementation(() => undefined)

    await outputAlert({ ok: true, data: { id: 'SOCKET-EXAMPLE-123' } }, 'text')

    expect(log).toHaveBeenCalledWith('{\n  "id": "SOCKET-EXAMPLE-123"\n}')
  })

  it('serializes the result envelope for JSON output', async () => {
    const log = vi.spyOn(logger, 'log').mockImplementation(() => undefined)

    await outputAlert({ ok: true, data: { id: 'SOCKET-EXAMPLE-123' } }, 'json')

    expect(log).toHaveBeenCalledWith(
      '{\n  "ok": true,\n  "data": {\n    "id": "SOCKET-EXAMPLE-123"\n  }\n}\n',
    )
  })
})
