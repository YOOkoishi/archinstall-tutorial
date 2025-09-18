---
title: 启动问题
description: 系统启动相关问题的解决方案
---

# 启动问题

解决系统无法正常启动的问题。

## GRUB 引导问题

### GRUB 不显示
```bash
# 从 Live USB 启动，挂载系统
mount /dev/sda3 /mnt
mount /dev/sda1 /mnt/boot
arch-chroot /mnt

# 重新安装 GRUB
grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB

# 重新生成配置
grub-mkconfig -o /boot/grub/grub.cfg
```

### GRUB Rescue 模式
```bash
# 在 GRUB Rescue 中查找分区
ls
ls (hd0,gpt3)/

# 设置启动分区
set root=(hd0,gpt3)
set prefix=(hd0,gpt3)/boot/grub
insmod normal
normal
```

## 内核 Panic

### 检查内核日志
```bash
# 查看启动日志
journalctl -b

# 查看内核消息
dmesg
```

### 使用 LTS 内核
```bash
# 安装 LTS 内核
sudo pacman -S linux-lts linux-lts-headers

# 重新生成 GRUB 配置
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## 显卡驱动问题

### 黑屏问题
启动时添加内核参数：
```
nomodeset
```

### NVIDIA 驱动冲突
```bash
# 禁用 nouveau 驱动
echo 'blacklist nouveau' | sudo tee /etc/modprobe.d/blacklist-nouveau.conf

# 重新生成 initramfs
sudo mkinitcpio -p linux
```

## 文件系统损坏

### ext4 文件系统检查
```bash
# 卸载分区后检查
sudo umount /dev/sda3
sudo fsck.ext4 /dev/sda3

# 自动修复
sudo fsck.ext4 -y /dev/sda3
```

## 紧急恢复

### 使用 chroot 修复
```bash
# 从 Live USB 启动
# 挂载分区
mount /dev/sda3 /mnt
mount /dev/sda1 /mnt/boot

# 进入系统
arch-chroot /mnt

# 执行修复操作
```
