---
title: 引导配置
description: 配置 GRUB 引导程序支持双系统
---

# 引导配置

配置 GRUB 引导程序以支持 Windows 和 Arch Linux 双系统。

## 安装 GRUB

```bash
# 安装 GRUB 相关包
pacman -S grub efibootmgr os-prober

# UEFI 系统安装
grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB

# BIOS 系统安装
grub-install --target=i386-pc /dev/sda
```

## 配置 GRUB

```bash
# 编辑 GRUB 配置
nano /etc/default/grub

# 启用 os-prober 以检测 Windows
# 取消注释或添加：
GRUB_DISABLE_OS_PROBER=false
```

## 生成配置文件

```bash
# 生成 GRUB 配置文件
grub-mkconfig -o /boot/grub/grub.cfg
```

## 验证双系统检测

如果正确检测到 Windows，你会看到类似输出：
```
Found Windows Boot Manager on /dev/sda1@/EFI/Microsoft/Boot/bootmgfw.efi
```

## 完成安装

```bash
# 退出 chroot 环境
exit

# 卸载分区
umount -R /mnt

# 重启系统
reboot
```

## 启动菜单

重启后你将看到 GRUB 启动菜单，可以选择：
- Arch Linux
- Windows Boot Manager
- 高级选项
