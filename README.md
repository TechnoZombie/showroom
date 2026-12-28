# TechnoZombie's Showroom

![GitHub last commit](https://img.shields.io/github/last-commit/technozombie/showroom)
![GitHub license](https://img.shields.io/github/license/technozombie/showroom)

A modern, React-based showroom website showcasing projects developed by TechnoZombie during their journey as a developer.

## 📋 Overview

This showroom website serves as a digital showroom for various projects, ranging from web applications to Java-based programs and libraries. The site features a clean, responsive design with animated page transitions and an interactive sidebar navigation system.

Built with React and Vite, the website efficiently displays project information through a combination of embedded iframes, markdown rendering, and image galleries.

## 🚀 Features

- **Modern SPA Architecture**: Built with React Router for seamless navigation
- **Animated Transitions**: Page transitions using Framer Motion animations
- **Responsive Design**: Adapts to different screen sizes
- **Interactive Navigation**: Sidebar for easy access to all projects
- **Markdown Rendering**: Project descriptions rendered from markdown files
- **Image Gallery**: Lightbox-style gallery for project screenshots
- **Embedded Applications**: Direct integration of live projects via iframes

## 🧰 Tech Stack

- **React**: UI library
- **React Router**: Routing and navigation
- **Framer Motion**: Animations and transitions
- **React Icons**: Icon library
- **CSS**: Custom styling

## 🗂️ Project Structure

The website consists of several key components:

### Core Components
- **Header**: Displays the site title
- **Sidebar**: Navigation menu with links to all projects
- **Showcase**: Main content area that renders different project views based on routes
- **Button**: Custom button component with navigation capabilities

### Project Pages
- **Home**: Landing page with introduction
- **About**: Information about the developer's background
- **ThisWebsite**: Information about the showroom site itself
- **Project Pages**: Individual pages for each featured project

### Utility Components
- **ImageGallery**: Lightbox-style gallery for project screenshots
- **MarkdownRenderer**: Renders markdown content for project descriptions
- **RemoteMarkdownRenderer**: Fetches and renders a README from a URL

To display a remote README, pass its URL to `RemoteMarkdownRenderer`:

```jsx
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";

const readmeUrl = "https://github.com/owner/repository/blob/main/README.md";
<RemoteMarkdownRenderer readmeUrl={readmeUrl} imageClassName="article-image" />
```

GitHub file links are fetched from `raw.githubusercontent.com`. Other URLs must
return raw Markdown and allow browser cross-origin requests. Relative links and
images resolve against the README location. As with `MarkdownRenderer`, embedded
HTML is not rendered.

## 📂 Featured Projects

The showroom showcases the following projects:

1. **PixelPainter** - A Java-based pixel art creation tool
2. **PixelPainter: Enhanced!** - An improved version with GUI and additional features
3. **Simplegraphz** - A lightweight Java graphics library (fork of simple-graphics)
4. **Currency Converter** - A web-based currency conversion tool
5. **QR Code Generator** - A tool for generating QR codes
6. **Chuck Norris: Facts** - A Chuck Norris facts generator
7. **Spacenewzz** - A space news aggregator

## 👨‍💻 Developer Journey

This website represents the developer's journey from a different career path into software development, beginning with a full-stack bootcamp in September 2023 and progressing to professional experience as a Java backend developer by March 2024.

The showroom demonstrates growth through various personal projects developed to enhance newly acquired skills, ranging from React applications to Java programs and libraries.

## 📝 License

[MIT License](LICENSE)

## 🔗 Links

- [GitHub Repository](https://github.com/technozombie)
- Live Demo: [TechnoZombie's Projects](https://technozombie.github.io/showroom)

---
