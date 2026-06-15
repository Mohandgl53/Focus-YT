# 🎯 YouTube Focus Extension

> Transform YouTube from a distraction platform into a focused learning environment.

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Manifest](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-green)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## 📖 Overview

YouTube is one of the world's largest learning platforms, but it is also designed to maximize engagement through recommendations, Shorts, homepage feeds, and suggested videos.

Many learners start with a tutorial and end up spending hours watching unrelated content.

**YouTube Focus Extension** is a browser extension designed to eliminate distractions and help learners stay focused on their educational goals.

The vision is simple:

> Learn from YouTube without getting pulled away by YouTube.

---

## 🚀 Problem Statement

A typical learning session looks like:

```text
Open Tutorial
     ↓
Recommended Video
     ↓
Another Recommendation
     ↓
Shorts Feed
     ↓
Lost Focus
```

YouTube Focus aims to transform the experience into:

```text
Open Tutorial
     ↓
Learn
     ↓
Complete Playlist
     ↓
Track Progress
     ↓
Achieve Goal
```

---

## ✨ Planned Features

### 🎥 Focus Viewer

A distraction-free video player designed specifically for learning.

Features:

* Embedded video player
* Clean interface
* Learning-first design
* Reduced distractions
* Educational workflow

---

### 📚 Playlist Learning System

Turn YouTube playlists into structured learning paths.

Features:

* Playlist navigation
* Previous/Next video controls
* Playlist progress tracking
* Resume learning support
* Completion tracking

---

### 🧠 Learning Modes

#### Study Mode

Best for structured learning.

Includes:

* Video player
* Description
* Resource links
* Playlist navigation

---

#### Research Mode

Best for exploring topics.

Includes:

* Video player
* Description
* Comments
* Playlist support

---

#### Ultra Focus Mode

Maximum concentration.

Includes:

* Video player only

No recommendations.

No distractions.

Just learning.

---

### 📊 Productivity Dashboard

Track learning progress through:

* Videos completed
* Learning streaks
* Watch time
* Focus score
* Playlist completion rate

---

## 🏗️ Project Architecture

```text
youtube-focus-extension/
│
├── docs/
├── src/
│   ├── components/
│   ├── extension/
│   ├── features/
│   │   ├── playlist/
│   │   └── viewer/
│   ├── pages/
│   ├── services/
│   ├── store/
│   └── types/
│
├── manifest.json
├── background.js
├── content.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Vite

### Browser Extension

* Chrome Extension API
* Manifest V3

### State Management

* React Context API

### Storage

* Chrome Storage API
* Local Storage (Development)

---

## 🌐 Browser Extension Installation

### Local Installation (Developer Mode)

1. Clone the repository:

```bash
git clone https://github.com/your-username/youtube-focus-extension.git
```

2. Move into the project:

```bash
cd youtube-focus-extension
```

3. Install dependencies:

```bash
npm install
```

4. Build the project:

```bash
npm run build
```

5. Open Chrome:

```text
chrome://extensions
```

6. Enable **Developer Mode**

7. Click **Load Unpacked**

8. Select the extension directory

The extension will now be available in your browser.

---

## 📖 How It Works

1. User opens a YouTube video or playlist.
2. The extension detects supported learning content.
3. Videos are displayed inside a focused learning environment.
4. Playlist progress is tracked.
5. Analytics are collected and displayed through the dashboard.

---

## 🎯 Intended Users

This project is designed for:

* Students
* Software Developers
* College Learners
* Competitive Exam Aspirants
* Researchers
* Self-Learners
* Professionals Upskilling Through Online Content

---

## 📈 Development Status

### Completed

* React + TypeScript setup
* Vite configuration
* Browser extension foundation
* Dashboard architecture
* Focus Viewer architecture
* Playlist system foundation
* Analytics foundation
* Chrome storage abstraction
* Build pipeline

### In Progress

* YouTube URL interception
* Playlist synchronization
* Viewer integration
* Progress persistence
* Analytics calculations

### Planned

* Learning streaks
* Focus score system
* Enhanced analytics
* Firefox support
* Cross-browser compatibility

---

## 🏪 Chrome Web Store

The extension is currently under active development.

A public Chrome Web Store release is planned after:

* Core Focus Viewer implementation
* Playlist tracking
* Analytics dashboard
* User testing
* Privacy policy preparation
* Cross-browser validation

---

## 🧪 Development

Run development server:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 💡 Motivation

As a learner, I noticed that YouTube is simultaneously one of the best and worst places to study.

The educational content is incredible.

The distractions are endless.

This project explores how browser extensions can help transform YouTube into a more focused and productive learning platform.

---

## 📄 License

MIT License

---

## 👨‍💻 Author

**Mohan**

Built with React, TypeScript, Vite, and Chrome Extension APIs.

If you find this project interesting, consider starring the repository and following its development.
