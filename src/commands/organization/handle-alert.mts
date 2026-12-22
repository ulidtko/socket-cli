import { fetchAlert } from './fetch-alert.mts'
import { outputAlert } from './output-alert.mts'

import type { OutputKind } from '../../types.mts'

export async function handleAlert(
  orgSlug: string,
  alertItemKey: string,
  outputKind: OutputKind,
): Promise<void> {
  const result = await fetchAlert(orgSlug, alertItemKey)

  await outputAlert(result, outputKind)
}
