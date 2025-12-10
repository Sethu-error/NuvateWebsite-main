/* eslint-disable @typescript-eslint/no-require-imports, @typescript-eslint/no-unused-vars */
// scripts/check-version.js
// Compatible with Node (GitHub Actions / local)

const { execSync } = require('child_process')
const fs = require('fs')

function getPkgVersion() {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  return pkg.version
}

function getGitTags() {
  try {
    return execSync('git tag --list', { encoding: 'utf8' }).split('\n').filter(Boolean)
  } catch {
    return []
  }
}

const pkgVersion = getPkgVersion()
const tags = getGitTags()

console.log(`package.json version: ${pkgVersion}`)
console.log(`existing git tags: ${tags.join(', ') || '(none)'}`)

if (tags.includes(`v${pkgVersion}`)) {
  console.error(`❌ Version v${pkgVersion} already exists. Bump your version.`)
  process.exit(1)
} else {
  console.log('✅ Version check passed.')
}
