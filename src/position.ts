import {patchCoordinates} from '@mattbusel/throng-review/coordinates'

// GitHub counts physical rows after the first hunk header, including later headers.
export function positionForLine(
  patch: string | undefined,
  line: number
): number {
  if (!patch?.startsWith('@@ ')) {
    throw new Error(
      'No text patch for the selected path in the first 100 files.'
    )
  }
  const rows = patch.split('\n')
  let position = 0
  for (const row of patchCoordinates(patch)) {
    while (
      rows[position]?.startsWith('@@ ') ||
      rows[position]?.startsWith('\\')
    ) {
      position++
    }
    if (row.newLine === line) return position
    position++
  }
  throw new Error(`Line ${line} is not in the commit diff.`)
}
