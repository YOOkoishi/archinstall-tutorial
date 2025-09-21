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
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
            customCss: [
                // 添加自定义 CSS
                './src/styles/custom.css',
            ],
            sidebar: [
                {
                    label: '开始',
                    items: [
                        { label: '介绍', slug: 'intro' },
                        { label: '准备工作', slug: 'preparation' },
                        { label: '系统要求', slug: 'requirements' },
                    ],
                },
                {
                    label: '安装教程',
                    items: [
                        { label: 'BIOS/UEFI 设置', slug: 'guides/bios-setup' },
                        { label: '制作启动盘', slug: 'guides/bootable-usb' },
                        { label: '磁盘分区', slug: 'guides/partitioning' },
                        { label: '安装基本系统', slug: 'guides/base-installation' },
                        { label: '系统配置', slug: 'guides/system-config' },
                        { label: '引导配置', slug: 'guides/bootloader' },
                    ],
                },
                {
                    label: '后续配置',
                    items: [
                        { label: '桌面环境', slug: 'post-install/desktop-environment' },
                        { label: '驱动安装', slug: 'post-install/drivers' },
                        { label: '常用软件', slug: 'post-install/software' },
                    ],
                },
                {
                    label: '故障排除',
                    items: [
                        { label: '常见问题', slug: 'troubleshooting/common-issues' },
                        { label: '启动问题', slug: 'troubleshooting/boot-issues' },
                        { label: '双系统问题', slug: 'troubleshooting/dual-boot' },
                    ],
                },
            ],
        }),
    ],
});
