import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '我的知识库',
  tagline: '工作笔记 · 个人知识 · 持续积累',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://zhangjunjie-glitch.github.io',
  baseUrl: '/my-wiki/',

  organizationName: 'zhangjunjie-glitch',
  projectName: 'my-wiki',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: 'https://github.com/zhangjunjie-glitch/my-wiki/edit/master/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/zhangjunjie-glitch/my-wiki/edit/master/',
          blogTitle: '动态',
          blogDescription: '记录工作和学习中的思考',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '我的知识库',
      logo: {
        alt: 'Wiki Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'workSidebar',
          position: 'left',
          label: '工作笔记',
        },
        {
          type: 'docSidebar',
          sidebarId: 'personalSidebar',
          position: 'left',
          label: '个人知识',
        },
        {to: '/blog', label: '动态', position: 'left'},
        {
          href: 'https://github.com/zhangjunjie-glitch/my-wiki',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '工作笔记',
          items: [
            {label: '测试相关', to: '/docs/work/testing/intro'},
            {label: '工具使用', to: '/docs/work/tools/intro'},
          ],
        },
        {
          title: '个人知识',
          items: [
            {label: '学习笔记', to: '/docs/personal/learning/intro'},
            {label: '读书笔记', to: '/docs/personal/reading/intro'},
          ],
        },
        {
          title: '更多',
          items: [
            {label: '动态', to: '/blog'},
            {label: 'GitHub', href: 'https://github.com/zhangjunjie-glitch/my-wiki'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 我的知识库. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'python', 'csharp'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
