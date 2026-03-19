# 🚀 Next.js Interactive Developer Portfolio Template

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=for-the-badge&logo=tailwind-css)
![i18n](https://img.shields.io/badge/i18n-Multi_Language-success?style=for-the-badge)

A highly customizable, production-ready, and interactive developer portfolio template built with modern web technologies. Designed for software engineers, full-stack developers, and IT professionals who want to stand out.

Beyond a simple digital business card, this template features a **hidden hacker terminal**, built-in **multi-language support (i18n)**, and an **MDX-powered** project showcase.

## ✨ Features

* **⚡ Framework:** Built with [Next.js 15 (App Router)](https://nextjs.org/) and 100% TypeScript.
* **🌍 Multi-Language (i18n):** Seamless URL-based routing for English, German, and Turkish using `next-intl`.
* **💻 Hidden Developer Terminal:** Press `CTRL + K` (or `Cmd + K`) to open an interactive command-line interface. Users can navigate, change themes, or fetch info via terminal commands.
* **📝 MDX Support:** Write your project case studies and blog posts using Markdown + JSX in a static, scalable way.
* **🌗 Dark/Light Mode:** Automatic system preference detection and manual toggle via `next-themes` and Tailwind CSS.
* **🎨 Styling:** Beautifully crafted with [Tailwind CSS](https://tailwindcss.com/) and modern UI principles.
* **📱 Fully Responsive:** Flawless experience across all mobile, tablet, and desktop devices.
* **🚀 SEO Optimized:** Ready for search engines and social media metadata.

## 🛠️ Tech Stack

* **Core:** React, Next.js, TypeScript
* **Styling:** Tailwind CSS
* **Content:** MDX
* **Internationalization:** next-intl
* **Deployment:** Vercel (Recommended)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

* Node.js (v18.17 or higher)
* npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ysfsrtl123/portfolio_vitrin.git
   cd your-repo-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio in action.

---

## ⚙️ Customization (Make It Yours)

This template is built to be easily customizable. You don't need to dig through complex components to change your personal data.

1. **Personal Data & Projects:** Open `src/data/index.ts`. All your projects, tech stack, and featured documents are stored here. Just replace the placeholder data with your own.

2. **Translations & Texts:** Open the `src/messages/` directory. You will find `.json` files for each supported language (`en.json`, `de.json`, `tr.json`). Update your "About Me", "Goals", and other textual content here.

3. **MDX Project Details:** To add deep-dive articles for your projects, navigate to `src/content/projects/[locale]/`. Create an `.mdx` file with the exact `id` you used in `data/index.ts`.

4. **Resume/CV:** Replace the placeholder PDF files in the `public/` directory (`cv-en.pdf`, `cv-de.pdf`, `cv-tr.pdf`) with your actual resumes.

---

## 🚢 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Log in to Vercel and click "Add New Project".
3. Import your repository. Vercel will automatically detect Next.js and configure the build settings.
4. Click "Deploy". Your portfolio will be live in seconds!

---

## 📜 Usage & Attribution

This template is open-source and free to use. You are fully permitted to modify the code, customize the design, remove sections, and adapt it to your personal needs. 

**However, there is only one condition for using this template:**
You must keep the original developer's signature and attribution link in the `Footer` component intact. Leaving the signature is a way to respect the original creator's hard work and support the open-source community.

---

*Designed and developed with ❤️ by [Yusuf Sertel]*