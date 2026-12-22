import { describe, expect } from 'vitest'

import constants, {
  FLAG_CONFIG,
  FLAG_DRY_RUN,
  FLAG_HELP,
} from '../../../../../src/constants.mts'
import { cmdit, spawnSocketCli } from '../../../../utils.mts'

describe('socket org alert', async () => {
  const { binCliPath } = constants

  cmdit(
    ['organization', 'alert', FLAG_HELP, FLAG_CONFIG, '{}'],
    `should support ${FLAG_HELP}`,
    async cmd => {
      const { code, stdout } = await spawnSocketCli(binCliPath, cmd)

      expect(stdout).toContain('View an organization alert')
      expect(stdout).toContain('socket org alert [options] <ALERT_ITEM_KEY>')
      expect(stdout).toContain('Permissions: alerts:list')
      expect(code, 'explicit help should exit with code 0').toBe(0)
    },
  )

  cmdit(
    [
      'organization',
      'alert',
      'SOCKET-EXAMPLE-123',
      FLAG_DRY_RUN,
      '--org',
      'example',
      FLAG_CONFIG,
      '{"apiToken":"fakeToken"}',
    ],
    'should accept an alert item key and organization in a dry run',
    async cmd => {
      const { code, stdout } = await spawnSocketCli(binCliPath, cmd)

      expect(code).toBe(0)
      expect(stdout).toContain('[DryRun]: Bailing now')
    },
  )

  cmdit(
    [
      'organization',
      'alert',
      FLAG_DRY_RUN,
      '--org',
      'example',
      FLAG_CONFIG,
      '{"apiToken":"fakeToken"}',
    ],
    'should require an alert item key',
    async cmd => {
      const { code, stdout } = await spawnSocketCli(binCliPath, cmd)

      expect(code).not.toBe(0)
      expect(stdout).not.toContain('[DryRun]: Bailing now')
    },
  )
})
