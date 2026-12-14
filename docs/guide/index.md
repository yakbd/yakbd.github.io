---
title: Install
description: "Download and install the yakbd tool and the YAKBD Editor on Windows, macOS or Linux."
---

# Install

YAKBD comes as two programs. **`yakbd`** is the command-line tool that converts, checks and builds layouts. The
**YAKBD Editor** is a desktop editor for `.kbl.json` files; it ships with `yakbd` inside and runs it for every check
and build. Both are free (MIT-0) and run on Windows, macOS and Linux.

A layout file builds the targets it adds, on any of these computers: a Linux PC builds a Windows installer, and a
Windows PC builds a macOS layout bundle. Android and iOS keyboards come as sources and resources that you build into your own app (an iOS
one on a Mac with Xcode). A Keyman package needs Keyman's compiler `kmc`. For QMK, VIA, Vial and Kanata, yakbd
writes the data files; QMK builds the firmware, VIA or Vial loads a saved layout, and Kanata runs the `.kbd`. You install
the layout on the device that types with it.

## Download

The editor includes the CLI (`yakbd`), so you need only one of the two. The editor edits and builds layouts on the desktop;
the CLI alone runs the same commands in a terminal. Both come from their latest release
([editor](https://github.com/yakbd/yakbd-gui/releases/latest), [CLI](https://github.com/yakbd/yakbd-cli/releases/latest)).

| your computer | Editor | CLI | then |
|---|---|---|---|
| Windows x64, ARM64 | [`yakbd-gui-setup.exe`](https://github.com/yakbd/yakbd-gui/releases/latest/download/yakbd-gui-setup.exe) | [`yakbd-cli-setup.exe`](https://github.com/yakbd/yakbd-cli/releases/latest/download/yakbd-cli-setup.exe) | Run it. It installs into `Program Files\YAKBD`; the CLI setup puts `yakbd` on the PATH, the editor's does not ([Running yakbd on Windows](./windows#running-yakbd-on-windows)). Unattended: `/quiet /norestart` from an elevated prompt. |
| Windows x86 (32-bit) | — | [`yakbd-cli-setup.exe`](https://github.com/yakbd/yakbd-cli/releases/latest/download/yakbd-cli-setup.exe) | As above; the editor needs 64-bit Windows. |
| macOS 14.4 or later (Intel and Apple silicon) | [`yakbd-gui.dmg`](https://github.com/yakbd/yakbd-gui/releases/latest/download/yakbd-gui.dmg) | [`yakbd-macos.tar.gz`](https://github.com/yakbd/yakbd-cli/releases/latest/download/yakbd-macos.tar.gz) | Editor: drag **YAKBD Editor** to Applications; it is not code-signed, so open it once, then click **Open Anyway** in **System Settings › Privacy & Security**. CLI: unpack and put `yakbd` on your PATH. |
| Linux x86-64 | [`yakbd-gui-x86_64.AppImage`](https://github.com/yakbd/yakbd-gui/releases/latest/download/yakbd-gui-x86_64.AppImage) (glibc 2.35 or later) | [`yakbd-linux-amd64.tar.gz`](https://github.com/yakbd/yakbd-cli/releases/latest/download/yakbd-linux-amd64.tar.gz) | Editor: make it executable and run it; it needs FUSE 2, or run it with `--appimage-extract-and-run`. CLI: unpack and put `yakbd` on your PATH. |
| Linux ARM64 | [`yakbd-gui-aarch64.AppImage`](https://github.com/yakbd/yakbd-gui/releases/latest/download/yakbd-gui-aarch64.AppImage) (glibc 2.38 or later: Ubuntu 24.04, Debian 13 and newer) | [`yakbd-linux-arm64.tar.gz`](https://github.com/yakbd/yakbd-cli/releases/latest/download/yakbd-linux-arm64.tar.gz) | As for x86-64. |

Each CLI archive holds `yakbd`, `LICENSE` and `NOTICE`. With Go 1.26 or later you can build the CLI yourself instead:

```sh
go install github.com/yakbd/yakbd-cli/cmd/yakbd@latest
```

Releases are not code-signed, so Windows may warn about an installer: [Windows security prompts](./windows-security-prompts)
explains each prompt. Uninstall from **Settings › Apps › Installed apps**, entry **YAKBD**.

On a minimal Linux system the AppImage may miss a few libraries every desktop has. On Debian or Ubuntu:

```sh
sudo apt install libgl1 libegl1 libxkbcommon0 libfontconfig1 libdbus-1-3 libglib2.0-0 libgssapi-krb5-2
# under X11 also:
sudo apt install libxcb-cursor0 libxcb-icccm4 libxcb-image0 libxcb-keysyms1 libxcb-render-util0 libxcb-shape0 libxcb-xkb1 libxkbcommon-x11-0
```

On Fedora, the X11 set is `sudo dnf install xcb-util-cursor xcb-util-wm xcb-util-image xcb-util-keysyms xcb-util-renderutil libxkbcommon-x11`.

The Windows installers of the tool and the editor are one product: each one sees, upgrades or keeps what the other
installed. Their switches (`/quiet`, `ADDLOCAL`, `REMOVE`, `ADDTOPATH`) are in
[Installer command line](/cli/installer-cli). To build the editor yourself, see
[Building the editor](/editor/building).

## Updates

yakbd, the editor and the setup wizards tell you when a newer release exists. The editor downloads the new version
into your Downloads folder and starts its setup when you click **Download and install** (the `yakbd` tool does the
download). Nothing is downloaded without that click. [Update checks](./updates) says what is requested, what is sent and how to turn it off.

## Checking a download

Every release has a `SHA256SUMS` file and a build provenance attestation for each file. With the GitHub CLI:

```sh
gh attestation verify yakbd-cli-setup.exe -R yakbd/yakbd-cli
gh attestation verify yakbd-gui-setup.exe -R yakbd/yakbd-gui
```

[Releases and checking a download](/cli/release#3-how-to-check-a-downloaded-file) has the details;
[Not code-signed](./code-signing-policy) says why releases carry no signature and what to click.

## Status

YAKBD is at yakbd 0.12 and format 0.12. Commands, options and the format may still change before 1.0.

- **Windows**: layouts built by yakbd are tested in Windows 10 and 11 virtual machines (x64 and x86): they load,
  type as expected, and install, upgrade and uninstall cleanly. ARM64 is tested in emulation only. Every CLDR
  release 49 keyboard imports and builds.
- **macOS**: bundles are installed, selected and typed by script on GitHub's macOS 15 and 26 runners (Apple silicon).
  Not tested yet: the steps in System Settings by hand, Intel Macs.
- **Linux**: test layouts are typed under libxkbcommon (Debian 13, Ubuntu 26.04, Fedora 45, Arch Linux), X11, weston,
  sway, KWin and mutter in containers. Not tested yet: a full GNOME Shell session, IBus, real keyboards.
- **ChromeOS**: the extensions are typed through a stand-in for ChromeOS's input-method interface in a container.
  Not tested yet: a Chromebook.
- **Android**: the sources yakbd writes, built into a test app, are installed, selected and typed with in the
  Android 15 and 16 emulator (API 35, 36): physical-keyboard layouts by key codes, the on-screen keyboard by taps,
  long press, multi-tap, flicks and physical keys. Android 14 lists a physical-keyboard layout but never applied
  it: treat it as not working. Not tested yet: real phones and tablets.
- **iOS**: the keyboard sources yakbd writes, built unsigned into a test app on GitHub's Mac runners, are installed,
  enabled and typed with by taps, long press, multi-tap and flicks in the iOS 26.5 simulator. Not tested by the
  project: installs on a device, TestFlight, the App Store.
- **Keyman**: packages install, are selected and type with Keyman for Linux 18; touch layouts type in KeymanWeb.
  Not tested yet: Keyman for Windows, macOS, Android and iOS.
- **QMK, VIA, Vial**: checked by firmware build and host tests only (QMK 0.34.8, boards `dz60` and `crkbd/rev1`):
  written `keymap.json` files compile and the firmware sends the expected key presses; VIA and Vial files are checked
  against their file formats and give the same keymap. Not tested yet: a physical keyboard.
- **Kanata**: written `.kbd` files run in Kanata 1.12's simulator and send the expected key presses.
- **.dof and akl.gg**: twelve published layouts import, and every format example exports to both.

The editor: [What is verified](/editor/verified). The format: [Status and changelog](/spec/status).

## Next

[Quick start](./quick-start): get a layout file, add a target, build it and install the result.
