import { appendFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const stable = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/

export function previousRelease(tags, current) {
  const compare = (a, b) => a.localeCompare(b, 'en', { numeric: true })
  return tags.filter(tag => stable.test(tag) && compare(tag, current) < 0)
    .sort(compare).at(-1)
}

export function summary(commits, repository) {
  if (!commits.length) return ''
  const bullets = commits.map(({ sha, commit, author }) => {
    const title = commit.message.split(/\r?\n/, 1)[0].trim().slice(0, 240)
      .replace(/[\\`*_{}[\]()<>#@]/g, '\\$&')
    const by = author?.login ? ' by @' + author.login : ''
    return '* ' + title + by + ' in [' + sha.slice(0, 7) + '](https://github.com/' + repository + '/commit/' + sha + ')'
  })
  return "## What's Changed\n\n" + bullets.join('\n') + '\n\n'
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GITHUB_REPOSITORY: repo, GITHUB_REF_NAME: tag } = process.env
  if (!stable.test(tag) || !repo) throw Error('Expected a repository and a stable version tag')
  function api(endpoint) {
    return JSON.parse(execFileSync('gh', ['api', 'repos/' + repo + '/' + endpoint], {
      encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
    }))
  }
  const merged = new Set(execFileSync('git', ['tag', '--merged', tag], { encoding: 'utf8' }).split('\n'))
  const tags = api('releases?per_page=100')
    .filter(release => !release.draft && !release.prerelease)
    .map(release => release.tag_name)
    .filter(name => merged.has(name))
  const previous = previousRelease(tags, tag)
  if (previous && process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, 'previous=' + previous + '\n')
  }
  const commits = previous
    ? api('compare/' + previous + '...' + tag + '?per_page=100').commits
    : api('commits?sha=' + tag + '&per_page=100').reverse()
  process.stdout.write(summary(commits, repo))
}
