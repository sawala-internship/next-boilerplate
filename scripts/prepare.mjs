import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

// ZIP/template downloads are useful before `git init`, too.
if (
  existsSync('.git') &&
  process.env.CI !== 'true' &&
  process.env.HUSKY !== '0'
) {
  const result = spawnSync('pnpm', ['exec', 'husky'], { stdio: 'inherit' })
  process.exitCode = result.status ?? 1
}
