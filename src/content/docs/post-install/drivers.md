---
title: 驱动安装
description: 安装硬件驱动程序
---

# 驱动安装

安装必要的硬件驱动以获得最佳性能。

## 显卡驱动

### NVIDIA 显卡
```bash
# 安装 NVIDIA 驱动
sudo pacman -S nvidia nvidia-utils

# 笔记本双显卡用户
sudo pacman -S nvidia nvidia-utils nvidia-prime
```

### AMD 显卡
```bash
# 安装 AMD 开源驱动
sudo pacman -S xf86-video-amdgpu mesa

# Vulkan 支持
sudo pacman -S vulkan-radeon
```

### Intel 集成显卡
```bash
# 安装 Intel 驱动
sudo pacman -S xf86-video-intel mesa

# Vulkan 支持
sudo pacman -S vulkan-intel
```

## 音频驱动

```bash
# 安装 PulseAudio
sudo pacman -S pulseaudio pulseaudio-alsa pavucontrol

# 或安装 PipeWire（推荐）
sudo pacman -S pipewire pipewire-alsa pipewire-pulse pipewire-jack wireplumber
```

## 网络驱动

大多数网络驱动已包含在内核中，如需额外驱动：

```bash
# 查看网络设备
lspci -k | grep -A 3 -i "network"

# 无线网卡驱动
sudo pacman -S linux-firmware
```

## 蓝牙支持

```bash
# 安装蓝牙支持
sudo pacman -S bluez bluez-utils

# 启用蓝牙服务
sudo systemctl enable bluetooth
sudo systemctl start bluetooth
```

## 打印机支持

```bash
# 安装 CUPS
sudo pacman -S cups

# 启用打印服务
sudo systemctl enable cups
sudo systemctl start cups
```
