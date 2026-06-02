# Contributing

Thank you for your interest in contributing to **WorkTimer Desktop**.

Contributions of all kinds are welcome, including bug fixes, documentation improvements, compatibility updates, and new features.

---

## Project Background

WorkTimer Desktop is an independent Electron-based modernization of the original WorkTimer desktop application.

### Original WorkTimer

Created and maintained by **Sirbastian Manning**

- https://www.worktimer.co.uk
- https://sirbastian.com
- https://x.com/sirbastian

### Original Design

**Miles Wheeler-Smith**

- https://github.com/mwheelersmith

This repository focuses on maintaining compatibility with modern Linux, Windows, and macOS systems while preserving the familiar WorkTimer experience.

---

## Development Setup

### Clone the Repository

```bash
git clone https://github.com/LeMiira/worktimer-app.git
cd worktimer-app
```

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
npm start
```

### Build Installers

```bash
npm run dist
```

---

## Reporting Bugs

Before creating a new issue, please check whether the issue has already been reported.

When submitting a bug report, please include:

- Operating system and version
- WorkTimer Desktop version
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots or logs if available

---

## Suggesting Features

Feature requests are welcome.

When suggesting a feature, please explain:

- The problem it solves
- The proposed solution
- Any alternatives considered

---

## Submitting Changes

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/my-feature
```

3. Make your changes
4. Test your changes
5. Commit your work

```bash
git commit -m "Describe your changes"
```

6. Push your branch

```bash
git push origin feature/my-feature
```

7. Open a Pull Request

---

## Pull Request Guidelines

Please:

- Keep pull requests focused on a single topic
- Follow the existing code style
- Update documentation when needed
- Test your changes before submitting
- Keep commits reasonably organized

---

## Build Artifacts

Please do **not** commit generated files such as:

```text
dist/
node_modules/
```

Installers and packaged builds should be published through GitHub Releases rather than committed to the repository.

---

## Code of Conduct

Please be respectful and constructive when interacting with other contributors.

Harassment, discrimination, or abusive behavior will not be tolerated.

---

## License

By contributing to this project, you agree that your contributions will be licensed under the ISC License used by this repository.