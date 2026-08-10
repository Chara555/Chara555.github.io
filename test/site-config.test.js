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
  assert.match(siteConfig, /^title:\s*Chara$/m)
  assert.match(siteConfig, /^author:\s*Chara$/m)
  assert.match(siteConfig, /^language:\s*zh-CN$/m)
  assert.match(siteConfig, /^theme:\s*yun$/m)
})

test('Yun presents the requested identity and two-line welcome', () => {
  const yunConfig = read('_config.yun.yml')

  assert.match(yunConfig, /^\s*title:\s*Chara$/m)
  assert.match(yunConfig, /^\s*url:\s*\/images\/avatar\.jpg$/m)
  assert.match(yunConfig, /<strong>战争即和平，自由即奴役，无知即力量。<\/strong><br>欢迎来到我的博客/)
})

test('avatar and Cognibase Maple Mono font assets are bundled locally', () => {
  const customCss = read('source/css/custom.css')
  const requiredAssets = [
    'source/images/avatar.jpg',
    'source/fonts/maple-mono-cn/MapleMono-NF-CN-Regular.woff2',
    'source/fonts/maple-mono-cn/MapleMono-NF-CN-Medium.woff2',
    'source/fonts/maple-mono-cn/MapleMono-NF-CN-SemiBold.woff2',
  ]

  for (const asset of requiredAssets) {
    assert.ok(fs.statSync(path.join(root, asset)).size > 0, `${asset} must not be empty`)
  }

  assert.match(customCss, /font-family:\s*["']Cognibase Maple Mono["']/)
  assert.match(customCss, /MapleMono-NF-CN-Regular\.woff2/)
  assert.match(customCss, /\.markdown-body/)
})

test('the first article is published with Hexo front matter', () => {
  const post = read('source/_posts/关于考研考公与就业的一次选择.md')

  assert.match(post, /^---\r?\n/)
  assert.match(post, /^title:\s*关于考研、考公与就业的一次选择$/m)
  assert.match(post, /^date:\s*2025-08-12$/m)
  assert.match(post, /^updated:\s*2026-08-10$/m)
  assert.match(post, /今天写这篇“博客”呢/)
})
