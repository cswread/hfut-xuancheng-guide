import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'HFUT 宣城校区 · 软件工程新生导航',
  description: '合肥工业大学宣城校区软件工程新生四年规划与校园生活指南',
  lang: 'zh-CN',
  base: '/hfut-xuancheng-guide/',
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/hfut-xuancheng-guide/favicon.svg' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }]
  ],
  vite: {
    resolve: {
      preserveSymlinks: true
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '宣城', link: '/xuancheng/' },
      { text: '校园生活', link: '/campus/' },
      { text: '合工大', link: '/hfut/' },
      { text: '四年规划', link: '/plan/' },
      { text: '新生清单', link: '/checklist/' }
    ],
    sidebar: {
      '/xuancheng/': [
        {
          text: '项目一 · 宣城',
          items: [
            { text: '城市简介', link: '/xuancheng/' },
            { text: '历史与人文', link: '/xuancheng/history' },
            { text: '吃在宣城', link: '/xuancheng/food' },
            { text: '住在宣城', link: '/xuancheng/stay' },
            { text: '行在宣城', link: '/xuancheng/transport' }
          ]
        }
      ],
      '/campus/': [
        {
          text: '项目二 · 宣城校区',
          items: [
            { text: '校区概况', link: '/campus/' },
            { text: '报到流程（2026）', link: '/campus/report' },
            { text: '学习场所', link: '/campus/study' },
            { text: '生活设施', link: '/campus/life' },
            { text: '社团与创新基地', link: '/campus/clubs' },
            { text: '校园网与信息化', link: '/campus/network' }
          ]
        }
      ],
      '/hfut/': [
        {
          text: '项目三 · 合肥工业大学',
          items: [
            { text: '学校简介', link: '/hfut/' },
            { text: '校史沿革', link: '/hfut/history' },
            { text: '三大校区', link: '/hfut/campuses' },
            { text: '学科与软工专业', link: '/hfut/majors' },
            { text: '保研政策', link: '/hfut/baoyan-policy' }
          ]
        }
      ],
      '/plan/': [
        {
          text: '项目四 · 四年规划',
          items: [
            { text: '总览与保研公式', link: '/plan/' },
            { text: '大一（2026.8–2027.7）', link: '/plan/year1' },
            { text: '大二（2027.9–2028.7）', link: '/plan/year2' },
            { text: '大三（2028.9–2029.7）', link: '/plan/year3' },
            { text: '大四（2029.9–2030.6）', link: '/plan/year4' },
            { text: '四六级规划', link: '/plan/cet' },
            { text: 'AI 时代方向选择', link: '/plan/ai-directions' },
            { text: '解惑体系', link: '/plan/confusion' }
          ]
        }
      ],
      '/checklist/': [
        {
          text: '项目五 · 新生清单',
          items: [
            { text: '大一新生自带清单', link: '/checklist/' }
          ]
        }
      ]
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新', formatOptions: { dateStyle: 'short', timeStyle: 'short' } },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '重置',
            backButtonTitle: '返回',
            noResultsText: '没有找到相关结果',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    footer: {
      message: '信息以合肥工业大学官方通知为准 · 更新指南见 <a href="/hfut-xuancheng-guide/maintenance">维护说明</a>',
      copyright: '© 2026 合工大宣城校区软件工程新生导航'
    }
  }
})
