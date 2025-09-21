---
title: 双系统问题
description: Windows 与 Arch Linux 双系统相关问题
---

# 双系统问题

解决 Windows 与 Arch Linux 双系统的常见问题。

## Windows 时间错误

### 问题描述
Windows 和 Linux 时间不一致。

### 解决方案
```bash
# 方法一：让 Linux 使用本地时间
sudo timedatectl set-local-rtc 1

# 方法二：让 Windows 使用 UTC（推荐）
# 在 Windows 中以管理员身份运行：
# reg add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /d 1 /t REG_DWORD /f
```

## GRUB 不检测 Windows

### 检查 Windows 引导分区
```bash
# 挂载 EFI 分区
sudo mount /dev/sda1 /mnt

# 查看 Windows 引导文件
ls /mnt/EFI/
```

### 重新配置 GRUB
```bash
# 编辑 GRUB 配置
sudo nano /etc/default/grub

# 确保启用 os-prober
GRUB_DISABLE_OS_PROBER=false

# 重新生成配置
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## Windows 更新破坏引导

### 问题描述
Windows 更新后无法进入 Linux。

### 解决方案
```bash
# 从 Live USB 启动
# 挂载系统分区
mount /dev/sda3 /mnt
mount /dev/sda1 /mnt/boot

# 进入系统
arch-chroot /mnt

# 重新安装 GRUB
grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB

# 重新生成配置
grub-mkconfig -o /boot/grub/grub.cfg
```

## 共享数据分区

### 创建 NTFS 共享分区
```bash
# 安装 NTFS 支持
sudo pacman -S ntfs-3g

# 挂载 NTFS 分区
sudo mount -t ntfs-3g /dev/sda5 /mnt/shared

# 永久挂载（添加到 fstab）
echo '/dev/sda5 /mnt/shared ntfs-3g defaults 0 0' | sudo tee -a /etc/fstab
```

## 快速启动冲突

### 禁用 Windows 快速启动
1. 打开控制面板 → 电源选项
2. 选择"选择电源按钮的功能"
3. 点击"更改当前不可用的设置"
4. 取消勾选"启用快速启动"

## EFI 分区空间不足

### 清理 EFI 分区
```bash
# 挂载 EFI 分区
sudo mount /dev/sda1 /mnt

# 查看空间使用
df -h /mnt

# 清理旧的内核文件
sudo rm /mnt/vmlinuz-linux-old
sudo rm /mnt/initramfs-linux-fallback-old.img
```

### 扩展 EFI 分区
使用 GParted 等工具扩展 EFI 分区到 1GB。
