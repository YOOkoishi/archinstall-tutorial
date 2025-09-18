---
title: 常用软件
description: 安装日常使用的软件应用
---

# 常用软件

安装日常工作和娱乐所需的软件。

## 软件包管理器

### yay（AUR 助手）
```bash
# 安装 yay
git clone https://aur.archlinux.org/yay.git
cd yay
makepkg -si
```

## 浏览器

```bash
# Firefox
sudo pacman -S firefox

# Google Chrome
yay -S google-chrome

# Chromium
sudo pacman -S chromium
```

## 办公软件

```bash
# LibreOffice
sudo pacman -S libreoffice-fresh

# 中文语言包
sudo pacman -S libreoffice-fresh-zh-cn
```

## 多媒体

```bash
# 视频播放器
sudo pacman -S vlc mpv

# 音频播放器
sudo pacman -S audacious

# 图片查看器
sudo pacman -S gwenview feh
```

## 开发工具

```bash
# 代码编辑器
sudo pacman -S code vim neovim

# Git
sudo pacman -S git

# 编程语言
sudo pacman -S python nodejs npm
```

## 系统工具

```bash
# 文件管理器
sudo pacman -S dolphin thunar

# 终端模拟器
sudo pacman -S konsole alacritty

# 系统监控
sudo pacman -S htop neofetch
```

## 输入法

```bash
# 安装 fcitx5
sudo pacman -S fcitx5 fcitx5-qt fcitx5-gtk fcitx5-chinese-addons

# 配置环境变量
echo 'export GTK_IM_MODULE=fcitx' >> ~/.pam_environment
echo 'export QT_IM_MODULE=fcitx' >> ~/.pam_environment
echo 'export XMODIFIERS=@im=fcitx' >> ~/.pam_environment
```

## 字体

```bash
# 中文字体
sudo pacman -S noto-fonts-cjk

# Windows 字体（可选）
yay -S ttf-ms-fonts
```

重启后即可使用这些软件。
