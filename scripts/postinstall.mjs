// node-pty ships a spawn-helper binary that npm sometimes unpacks without the
// executable bit, which makes every spawn fail with "posix_spawnp failed".
// npm can do the same to package CLIs, so `electron-vite` etc. fail with
// "Permission denied" when the scripts run them.
import { chmodSync, existsSync, readdirSync, realpathSync } from 'node:fs'
import { join } from 'node:path'

const root = join('node_modules', 'node-pty')
const dirs = [join(root, 'build', 'Release')]
const prebuilds = join(root, 'prebuilds')
if (existsSync(prebuilds)) for (const d of readdirSync(prebuilds)) dirs.push(join(prebuilds, d))

for (const dir of dirs) {
  const helper = join(dir, 'spawn-helper')
  if (existsSync(helper)) chmodSync(helper, 0o755)
}

const bin = join('node_modules', '.bin')
if (existsSync(bin)) {
  for (const name of readdirSync(bin)) {
    const link = join(bin, name)
    if (existsSync(link)) chmodSync(realpathSync(link), 0o755)
  }
}
