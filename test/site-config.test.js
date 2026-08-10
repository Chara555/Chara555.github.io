const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const root = path.resolve(__dirname, '..')
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8')

test('site is a Hexo blog using the Yun theme', () => {
  const packageJson = JSON.parse(read('package.json'))
  const siteConfig = read('_config.yml')

  assert.match(packageJson.dependencies.hexo, /^\^?8\./)
  assert.ok(packageJson.dependencies['hexo-theme-yun'])
  assert.match(packageJson.hexo.version, /^8\./)
  assert.match(siteConfig, /^title:\s*Chara$/m)
  assert.match(siteConfig, /^author:\s*Chara$/m)
  assert.match(siteConfig, /^language:\s*zh-CN$/m)
  assert.match(siteConfig, /^theme:\s*yun$/m)
})

test('Yun presents the requested identity and two-line welcome', () => {
  const siteConfig = read('_config.yml')
  const yunConfig = read('_config.yun.yml')

  assert.match(yunConfig, /^\s*title:\s*Chara$/m)
  assert.match(yunConfig, /^\s*url:\s*\/images\/avatar\.jpg$/m)
  assert.match(siteConfig, /^subtitle:\s*战争即和平，自由即奴役，无知即力量。$/m)
  assert.match(siteConfig, /^description:\s*欢迎来到我的博客$/m)
  assert.match(yunConfig, /notice:\r?\n\s+enable:\s*false/)
})

test('avatar is bundled locally and Yun keeps its default font stack', () => {
  const customCss = read('source/css/custom.css')
  const avatar = path.join(root, 'source/images/avatar.jpg')

  assert.ok(fs.statSync(avatar).size > 0, 'avatar must not be empty')
  assert.doesNotMatch(customCss, /@font-face/)
  assert.doesNotMatch(customCss, /font-family/)
  assert.match(customCss, /\.markdown-body/)
})

test('the first article is published with Hexo front matter', () => {
  const post = read('source/_posts/关于考研考公与就业的一次选择.md')

  assert.match(post, /^---\r?\n/)
  assert.match(post, /^title:\s*第一篇博客--关于考研、考公与就业的一次选择$/m)
  assert.match(post, /^date:\s*2025-08-12$/m)
  assert.match(post, /^updated:\s*2026-08-10$/m)
  assert.match(post, /今天写这篇“博客”呢/)
})
