<div align="center">
  <img src="images/logo.png" alt="WorkTimer Logo" width="200" />
  <h1>WorkTimer Desktop (Modern Edition)</h1>
  <p><em>A fast, lightweight, and Linux-friendly Electron client for <a href="https://www.worktimer.co.uk/desktop/">WorkTimer.co.uk</a>.</em></p>

  <img src="https://img.shields.io/badge/Electron-191970?style=for-the-badge&logo=Electron&logoColor=white" alt="Electron Badge" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Badge" />
  <img src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux Badge" />
  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge" alt="Status Badge" />
</div>

<br />

## 🌟 Overview

This is an alternative, modern desktop client for WorkTimer, originally built on the now-deprecated Adobe AIR framework. This version has been fully migrated to **Electron**, ensuring seamless compatibility across modern operating systems, with first-class support for Linux environments.

Say goodbye to missing AIR dependencies and hello to a smooth, native desktop experience.

## ✨ Key Features

- **Cross-Platform Compatibility:** Runs flawlessly on Linux, macOS, and Windows.
- **Modern Web Standards:** Uses standard HTML5 `localStorage` for fast, secure session management instead of legacy encrypted blobs.
- **Lightweight & Fast:** Direct integration with the WorkTimer API without the bloated Adobe AIR runtime overhead.
- **Automatic External Link Handling:** Safely opens account pages and registration links directly in your system's default browser.

## 🚀 Getting Started

### Prerequisites

You will need [Node.js](https://nodejs.org/en/) and `npm` installed on your system to run the client.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/LeMiira/worktimer-app.git
   cd worktimer-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the application:
   ```bash
   npm start
   ```

## 🛠️ Tech Stack

- **[Electron](https://www.electronjs.org/)** - For modern cross-platform desktop application packaging.
- **HTML5/CSS3/JavaScript** - For the UI and business logic.
- **MooTools** - Preserved the classic frontend framework used by the original application.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📜 License

This project is not officially affiliated with WorkTimer.co.uk. It is a fan-made compatibility layer and migration of the original client. All respective branding and API services belong to their original creators.
