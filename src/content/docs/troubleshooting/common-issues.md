---
title: 常见问题
description: 安装过程中的常见问题及解决方案
---

# 常见问题

安装和使用过程中的常见问题解决方案。

## 网络连接问题

### 无线网络连接
```bash
# 查看网络接口
ip link

# 启用无线接口
ip link set wlan0 up

# 连接无线网络
iwctl
station wlan0 scan
station wlan0 get-networks
station wlan0 connect SSID
```

### 有线网络问题
```bash
# 查看网络状态
systemctl status NetworkManager

# 重启网络服务
sudo systemctl restart NetworkManager
```

## 分区表错误

### GPT 分区表损坏
```bash
# 修复 GPT 分区表
sudo gdisk /dev/sda
# 选择 'r' 进入恢复模式
# 选择 'b' 备份 GPT 到 MBR
# 选择 'w' 写入更改
```

## 时间同步问题

```bash
# 启用 NTP 时间同步
sudo timedatectl set-ntp true

# 手动同步时间
sudo ntpd -qg
```

## 软件包冲突

```bash
# 强制刷新软件包数据库
sudo pacman -Syyu

# 清理软件包缓存
sudo pacman -Scc
```

## 用户权限问题

```bash
# 将用户添加到 wheel 组
sudo usermod -aG wheel username

# 检查 sudo 配置
sudo visudo
```

## 显示问题

### 分辨率异常
```bash
# 查看可用分辨率
xrandr

# 设置分辨率
xrandr --output HDMI-1 --mode 1920x1080
```

### 字体模糊
```bash
# 安装字体配置
sudo pacman -S fontconfig

# 重建字体缓存
fc-cache -fv
```
