<div align="center">
  <img src="images/logo.png" alt="WorkTimer Logo" width="200" />

# WorkTimer Desktop

*A modern, lightweight, cross-platform desktop client for WorkTimer.co.uk.*

![Electron](https://img.shields.io/badge/Electron-191970?style=for-the-badge&logo=Electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![Windows](https://img.shields.io/badge/Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)
![macOS](https://img.shields.io/badge/macOS-000000?style=for-the-badge&logo=apple&logoColor=white)

</div>

---

## 🌟 Overview

WorkTimer Desktop is a modern Electron-based replacement for the original Adobe AIR WorkTimer client.

The original application relied on Adobe AIR, which is no longer maintained on many systems and can be difficult to run on modern operating systems. This project brings the WorkTimer experience to Linux, Windows, and macOS while preserving the familiar workflow and interface.

## ✨ Features

- Cross-platform support for Linux, Windows, and macOS
- Lightweight Electron-based desktop application
- Modern HTML5 localStorage session handling
- Automatic opening of external links in the default browser
- No Adobe AIR dependency required
- Native installers for all major operating systems
- Desktop and application menu integration
- Familiar WorkTimer experience

---

## 📦 Installation

### Download a Release

Download the latest release from the repository's Releases page.

Choose the package appropriate for your operating system:

| Platform | Package |
|-----------|----------|
| Windows | `.exe` Installer |
| Linux | `.AppImage` or `.deb` |
| macOS | `.dmg` |

Once installed, WorkTimer Desktop will appear in your application menu and can optionally create desktop shortcuts.

---

## 🚀 Running From Source

### Prerequisites

- Node.js 18 or newer
- npm

### Clone the Repository

```bash
git clone https://github.com/LeMiira/worktimer-app.git
cd worktimer-app
```

### Install Dependencies

```bash
npm install
```

### Start the Application

```bash
npm start
```

---

## 🏗️ Building Installers

This project uses Electron Builder to create native installers.

```bash
npm run dist
```

Generated packages will be placed in:

```text
dist/
```

Examples:

### Linux

```text
WorkTimer-Desktop.AppImage
worktimer-desktop_1.0.0_amd64.deb
```

### Windows

```text
WorkTimer Desktop Setup.exe
```

### macOS

```text
WorkTimer Desktop.dmg
```

---

## 🖥️ Desktop Integration

### Windows

- Start Menu shortcut
- Optional Desktop shortcut
- Native installer and uninstaller

### Linux

- Application menu entry
- Desktop launcher
- AppImage support
- Debian package support

### macOS

- Applications folder installation
- Dock integration
- DMG installer

---

## 🛠️ Tech Stack

- Electron
- JavaScript
- HTML5
- CSS3
- MooTools

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome.

Please see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 🙏 Credits

### Original WorkTimer

Created and maintained by **Sirbastian Manning**

- https://www.worktimer.co.uk
- https://sirbastian.com
- https://x.com/sirbastian

### Original Design

**Miles Wheeler-Smith**

- https://github.com/mwheelersmith

### Electron Modernization

**Mira**

- Modern Electron desktop implementation
- Linux compatibility support
- Cross-platform packaging and distribution

---

## ⚠️ Disclaimer

This project is an independent Electron-based modernization of the original WorkTimer desktop client.

It is not affiliated with, endorsed by, or maintained by WorkTimer.co.uk.

All trademarks, branding, and service rights belong to their respective owners.

---

## 📜 License

ISC License. See the [LICENSE](LICENSE) file for details.