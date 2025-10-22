// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightThemeRapide from 'starlight-theme-rapide'

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            plugins: [starlightThemeRapide()],
            title: 'Arch Linux & Windows 双系统安装教程',
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/USTB-806/archinstall-tutorial' }],
            customCss: [
                // 添加自定义 CSS
                './src/styles/custom.css',
            ],
            sidebar: [
                {
                    label: '🏠 开始',
                    items: [
                        { label: '序章', slug: 'index' },
                    ],
                },
                {
                    label: '📚 准备工作',
                    items: [
                        { label: '直面差异', slug: 'prepare/head-on-blow' },
                        { label: '认识 Arch Linux', slug: 'prepare/understand' },
                    ],
                },
                {
                    label: '🌱 新手上路',
                    items: [
                        {
                            label: '💾 基础安装',
                            items: [
                                { label: '安装前的准备', slug: 'rookie/pre-install' },
                                { label: '虚拟机安装前的准备', slug: 'rookie/pre-virt' },
                                { label: 'archlinux 基础安装', slug: 'rookie/basic-install' },
                                { label: '基础安装详解', slug: 'rookie/basic-install-detail' },
                            ],
                        },
                        {
                            label: '🔩 进阶安装',
                            items: [
                                { label: '桌面环境与常用应用安装', slug: 'rookie/desktop-env-and-app' },
                                { label: '显卡驱动', slug: 'rookie/graphic-driver' },
                                { label: '透明代理', slug: 'rookie/transparent' },
                            ],
                        },
                    ],
                },
                {
                    label: '🛠️ 进阶话题',
                    items: [
                        {
                            label: '⚙️ 可选配置',
                            items: [
                                { label: '可选配置（基础篇）', slug: 'advanced/optional-cfg-1' },
                                { label: '可选配置（进阶篇）', slug: 'advanced/optional-cfg-2' },
                                { label: '功耗控制', slug: 'advanced/power-ctl' },
                            ],
                        },
                        {
                            label: '🌸 系统美化',
                            items: [
                                { label: '系统美化（布局）', slug: 'advanced/beauty-1' },
                                { label: '系统美化（主题）', slug: 'advanced/beauty-2' },
                                { label: '系统美化（终端）', slug: 'advanced/beauty-3' },
                            ],
                        },
                        {
                            label: '🧰 系统管理',
                            items: [
                                { label: '合格的系统管理员', slug: 'advanced/system-ctl' },
                                { label: '常见问题', slug: 'advanced/debug' },
                                { label: '制作系统盘', slug: 'advanced/make-install-disk' },
                                { label: 'Btrfs 相关', slug: 'advanced/btrfs' },
                               // { label: '安全启动', slug: 'advanced/secure-boot'},
                            ],
                        },
                    ],
                },
                {
                    label: '📦 应用软件',
                    items: [
                        { label: '去这里看看', slug: 'app/common/gohere' },
                    ],
                },
                {
                    label: '📝 后记',
                    items: [
                        { label: '致谢', slug: 'postscript/about' },
                    ],
                },
            ],
        }),
    ],
});
