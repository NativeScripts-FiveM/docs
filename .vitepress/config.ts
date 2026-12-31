import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'en-US',
  title: 'Native Scripts',
  description: 'Native Scripts — FiveM (GTA5) script documentation',

  // Repo serves at https://nativescripts-fivem.github.io/docs/
  base: '/docs/',
  cleanUrls: true,

  // Lock the site to dark mode and hide the appearance toggle in the nav.
  appearance: 'force-dark',

  // Synced READMEs may reference repo-relative files (./config.lua, ./utils/, html/…)
  // that don't exist in the docs site context. Don't fail the build for those.
  ignoreDeadLinks: [
    /^\.\/.+\.lua$/,
    /^\.\/sql\//,
    /^\.\/config\.lua$/,
    /^\.\/html\//,
    /^html\/README/,
    /^\.\/utils\//,
    /^\.\/install\//,
    // Repo-relative source links in synced READMEs (e.g. client/main.lua).
    /^(client|server|shared)\//,
  ],

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/docs/logo.png' }],
    ['meta', { name: 'theme-color', content: '#7c2d12' }],

    // Open Graph — controls the preview card on Discord, Slack, Twitter, etc.
    // The og:image MUST be an absolute URL.
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Native Scripts' }],
    ['meta', { property: 'og:title', content: 'Native Scripts — FiveM' }],
    ['meta', { property: 'og:description', content: 'Framework-agnostic FiveM scripts — ESX, QBCore, Qbox and standalone, one codebase via the ns-utils Utils.* layer.' }],
    ['meta', { property: 'og:url', content: 'https://nativescripts-fivem.github.io/docs/' }],
    ['meta', { property: 'og:image', content: 'https://nativescripts-fivem.github.io/docs/logo.png' }],
    ['meta', { property: 'og:image:width', content: '1254' }],
    ['meta', { property: 'og:image:height', content: '1254' }],
    ['meta', { property: 'og:image:alt', content: 'Native Scripts logo' }],

    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Native Scripts — FiveM' }],
    ['meta', { name: 'twitter:description', content: 'Framework-agnostic FiveM scripts — ESX, QBCore, Qbox, standalone.' }],
    ['meta', { name: 'twitter:image', content: 'https://nativescripts-fivem.github.io/docs/logo.png' }],
  ],

  // This GitHub Pages build is a mirror: the same markdown is rendered inside
  // the store at https://nativescripts.com/docs/..., which is the copy we want ranked.
  // Point every page's canonical there so Google folds this host into it
  // instead of treating the two as competing duplicates.
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '').replace(/\.md$/, '')
    const canonical = 'https://nativescripts.com/docs' + (path ? '/' + path : '')
    return [['link', { rel: 'canonical', href: canonical }]]
  },

  markdown: {
    // Custom slugify mirrors GitHub's anchor algorithm exactly so synced README
    // anchors (e.g. #7-discord-server-only) keep working.
    anchor: {
      slugify: (str: string) =>
        str
          .toLowerCase()
          .trim()
          .replace(/[\s_]+/g, '-')
          .replace(/[^\w\-]+/g, '')
          .replace(/--+/g, '-')
          .replace(/^-+|-+$/g, ''),
    },
  },

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Native Scripts — FiveM',

    nav: [],

    sidebar: [
      {
        text: '⚙️ Core',
        collapsed: false,
        items: [],
      },
      // No "FiveM Resources" group header — scripts listed flat below Core.
      { text: '🛡️ ns-admin', link: '/scripts/fivem/ns-admin' },
      { text: '🎨 Hide & Hue', link: '/scripts/fivem/ns-hidehue' },
      { text: '🎯 ns-pvphud', link: '/scripts/fivem/ns-pvphud' },
      { text: '💬 ns-pvpchat', link: '/scripts/fivem/ns-pvpchat' },
      { text: '🏆 ns-leaderboard', link: '/scripts/fivem/ns-leaderboard' },
      { text: '🎬 ns-loadingscreen', link: '/scripts/fivem/ns-loadingscreen-fivem' },
      { text: '🖼️ ns-poster', link: '/scripts/fivem/ns-poster' },
      { text: '🎁 ns-kits', link: '/scripts/fivem/ns-kits' },
      { text: '🎒 ns-inventory', link: '/scripts/fivem/ns-inventory' },
      { text: '💀 ns-killeffects', link: '/scripts/fivem/ns-killeffects' },
      { text: '🪂 ns-advanced-airdrop', link: '/scripts/fivem/ns-advanced-airdrop' },
      { text: '🪧 ns-homelessjob', link: '/scripts/fivem/ns-homelessjob' },
      { text: '⚔️ ns-crew', link: '/scripts/fivem/ns-crew' },
      { text: '🎁 ns-dailyrewards', link: '/scripts/fivem/ns-dailyrewards' },
      { text: '🎄 ns-christmas', link: '/scripts/fivem/ns-christmas' },
      { text: '🪂 ns-loadingscreenv2', link: '/scripts/fivem/ns-loadingscreenv2' },
      { text: '🚚 ns-truckerjob', link: '/scripts/fivem/ns-truckerjob' },
      { text: '🚌 ns-busjob', link: '/scripts/fivem/ns-busjob' },
      { text: '🛡️ ns-safezone', link: '/scripts/fivem/ns-safezone' },
      { text: '📰 ns-weazelnews', link: '/scripts/fivem/ns-weazelnews' },
      { text: '👥 ns-squad', link: '/scripts/fivem/ns-squad' },
      { text: '🎁 ns-giveaway', link: '/scripts/fivem/ns-giveaway' },
      { text: '👻 Phantom Ped', link: '/scripts/fivem/ns-phantomped' },
      { text: '💀 ns-killfeed', link: '/scripts/fivem/ns-killfeed' },
      { text: '🎲 Party Games', link: '/scripts/fivem/ns-partygames' },
      { text: '🐇 Moon Rabbit Cafe', link: '/scripts/fivem/ns-moonrabbit-cafe' },
      { text: '🐼 Panda Cafe', link: '/scripts/fivem/ns-pandacafe' },
      { text: '🦋 Moth Lantern', link: '/scripts/fivem/ns-mothlantern' },
      { text: '👕 illenium-appearance-rework', link: '/scripts/fivem/illenium-appearance-rework' },
      { text: '🎯 ox_target-rework', link: '/scripts/fivem/ox_target-rework' },
    ],

    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/UyyngemnF8' },
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
        },
        link: 'https://nativescripts.com/',
        ariaLabel: 'Store',
      },
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Native Scripts',
    },

    search: {
      provider: 'local',
    },

    outline: { label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'medium' } },
  },

  lastUpdated: true,
})
