# Pakka - Modern Context Management

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PNPM](https://img.shields.io/badge/pnpm-%234a4a4a.svg?logo=pnpm&logoColor=FF6C37)](https://pnpm.io/)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io/)

A modern, type-safe context management solution built with TypeScript, designed for building scalable applications with excellent developer experience.

## ✨ Features

- **Type-Safe**: Built with TypeScript for superior type safety and developer experience
- **Monorepo Architecture**: Structured as a monorepo using pnpm workspaces for better code organization
- **Modular Design**: Separated into core and CLI packages for flexible usage
- **Modern Tooling**: Utilizes modern development tools like tsup, ESLint, and Prettier
- **Zero Dependencies**: Lightweight with minimal external dependencies

## 📦 Packages

This monorepo contains the following packages:

- `@pakka/core`: Core context management functionality
- `@pakka/cli`: Command-line interface for working with the context system

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/pakka.git
cd pakka

# Install dependencies
pnpm install

# Build all packages
pnpm build
```

## 🛠 Development

### Available Scripts

- `pnpm build` - Build all packages
- `pnpm dev` - Start development mode
- `pnpm test` - Run tests
- `pnpm lint` - Lint all packages
- `pnpm format` - Format code using Prettier

### Project Structure

```
.
├── packages/          # All packages
│   ├── core/         # Core context management
│   └── cli/          # Command line interface
├── scripts/          # Build and development scripts
├── .prettierrc       # Prettier configuration
└── tsconfig.base.json # Base TypeScript configuration
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the ISC License. See `LICENSE` for more information.

## 📧 Contact

Project Link: [https://github.com/saurabhk79/pakka](https://github.com/saurabhk79/pakka)
