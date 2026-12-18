<p align="center">
    <img  src="https://readme-typing-svg.herokuapp.com/?color=45ffaa&size=40&width=900&height=80&lines=Welcome%20to%20AI%20Content%20Generator"/>
</p>
<p align="center">

<a href="https://github.com/iamkanhaiyakumar/ai-content-generator"><img src="https://badges.frapsoft.com/os/v1/open-source.svg?v=103"></a> <a href="https://github.com/iamkanhaiyakumar/ai-content-generator/blob/master/LICENSE"><img src="https://img.shields.io/badge/MIT-Licence-blue.svg?v=103"></a> 

![GitHub issues](https://img.shields.io/github/issues/iamkanhaiyakumar/ai-content-generator)
![GitHub pull requests](https://img.shields.io/github/issues-pr/iamkanhaiyakumar/ai-content-generator)
![GitHub forks](https://img.shields.io/github/forks/iamkanhaiyakumar/ai-content-generator)
![GitHub Repo stars](https://img.shields.io/github/stars/iamkanhaiyakumar/ai-content-generator?style=social)
![GitHub contributors](https://img.shields.io/github/contributors/iamkanhaiyakumar/ai-content-generator)
<br/>
![Repo Size](https://img.shields.io/github/repo-size/iamkanhaiyakumar/ai-content-generator)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](https://egghead.io/courses/how-to-contribute-to-an-open-source-project-on-github?af=5236ad)
<br/>
![Visitors Count](https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fgithub.com%2Fiamkanhaiyakumar2023%2Fai-content-generator&label=visitors&countColor=%2337d67a&style=flat&labelStyle=upper)
</p>

## Project Structure ✨

Check the project structure here [Project Structure](PROJECT_STRUCTURE.md)

## Table of Contents 
1. [Introduction](#introduction)
2. [Tech Stack](#tech-stack)
3. [Features](#features)
4. [Installation Guide](#installation-guide)
5. [Contributing Guide](#contributing-guide)
6. [Outreach](#outreach)
7. [Project Admin](#project-admin)
8. [Code of Conduct](#code-of-conduct)
9. [Learn More](#learn-more)
10. [Deploy on Vercel](#deploy-on-vercel)
11. [License](#license)
12. [Support](#support)
13. [Contributors](#contributors)

## ✨🎈Introduction

AI Content Generator is a web-based application built using **Next.js** and **TypeScript**. It is designed to create AI-driven content generation tools with modern development frameworks. The project aims to provide efficient and scalable content workflows to improve productivity, and it is deployable via **Vercel** for quick and easy hosting.

## ⌨️Tech Stack

- **React**: A JavaScript library for building user interfaces.
- **Next.js**: A React framework for server-side rendering and static site generation.
- **Google Gemini**: Generates the content and the originality review. Called only from server actions, so the API key never reaches the browser.
- **Neon Postgres + Drizzle ORM**: Stores each user's generation history and credit usage.
- **Clerk**: Authentication and user management made simple.
- **TailwindCSS**: A utility-first CSS framework for rapid UI development.
- **TypeScript**: A typed superset of JavaScript that adds static typing.

## 💻Features 

- AI-driven content generation from 40+ templates (blogs, social posts, code, emails and more), with a tone selector.
- AI-estimated originality review of each result.
- Per-user history and a credit limit enforced on the server.
- Scalable and efficient automated content workflows.
- Server-side rendering and static site generation using Next.js.
- Integrated user management and authentication via Clerk.
- Stylish, responsive design using TailwindCSS.
- Easy deployment through Vercel.

  ## 🧑🏻‍💻Installation Guide 

1. *Clone this repository to your local machine:*

   ```
   git clone https://github.com/iamkanhaiyakumar/ai-content-generator.git
   cd ai-content-generator
   ```
2. *Install the required dependencies:*
   ```
   npm install 
   ```

3. *Setup environment variables*
Copy `.env.example` to `.env.local` in the root directory and fill in the values (see the NeonDB, Clerk and Gemini setup below):
   ```
   cp .env.example .env.local
   ```
4. *Run the application*
For development:
```
npm run dev
```
For production:
```
npm run build
npm start
```

## 📦 Settingup NeonDB  and Clerk 


1. Go to [Neon](https://neon.tech/) and sign up for a new account or log in if you already have one.

### Step 2: Create a Database
1. In your Neon dashboard, click on **Create Database**.
2. Enter a name for your database and select your preferred region.
3. Click on **Create** to provision your new database.
4. Choose next.js and go to tab .env just below and copy the 'DATABASE_URL'
5. Update your `.env.local` file to include the connection string:


## Creating Clerk 
1. Create application in [Clerk](https://clerk.com/)
2. Choose next.js
3. In second step copy all the content of .env.local from ***clerk*** platform
4. Paste it in .env.local in your local machine




## Getting a Gemini API key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create an API key.
2. Add it to `.env.local` as `GEMINI_API_KEY`.

> ⚠️ Do **not** prefix it with `NEXT_PUBLIC_`. Variables with that prefix are bundled into the browser code, where anyone can read them.

## .env.local
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
CLERK_SECRET_KEY="your-clerk-secret-key"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
DATABASE_URL="your-neon-database-url"
GEMINI_API_KEY="your-gemini-api-key"
# Optional: defaults to gemini-2.5-flash
# GEMINI_MODEL="gemini-2.5-flash"
```

After setting `DATABASE_URL`, create the table with:
```
npm run db:push
```




 ## 🛠️ Contributing Guide

We welcome contributions to the **AI Content Generator** project! To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature-name`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature-name`)
5. Create a new Pull Request

Please refer to the [CONTRIBUTING.md](CONTRIBUTING%20.md) for more detailed information.


## 💪 Outreach

AI Content Generator is proudly part of global initiatives engaging with passionate developers and open-source enthusiasts worldwide:

 <table>
  <tr>
    <th>Name</th>
    <th>Logo</th>
    <th>Purpose</th>
  </tr>
  <tr>
    <td>GSSoC'2024-Extd </td>
    <td><img src="https://github.com/user-attachments/assets/1bd8ab15-604e-4ac9-a33e-dc753a07be23" alt="a white background with the text, GirlScript Summer of Code next to an orange flower"></td>
    <td>  The coding period is from October 1st to October 30th, during which contributors make contributions and earn points on the platform. </td>
  </tr>
  <tr>
    <td>Hacktoberfest 2024 </td>
    <td><img src="https://github.com/user-attachments/assets/027eb349-43f2-4834-9343-1e8ba0bf54ed" alt="a black background with the official logo of Hacktoberfest 2024"></td>
    <td>  Hacktoberfest is a month-long October event welcoming all skill levels to join the open source community, contribute quality pull requests on GitHub, and earn cool swag. </td>
  </tr>
</table>


  <h1 align=center>
	  
  ## Project Admin 

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People%20with%20professions/Man%20Technologist%20Medium%20Skin%20Tone.png" alt="man-techno" height=40 width=40> </h1>

  <p align="center">
  <a href="https://github.com/Soumojitshome2023"><img src="https://avatars.githubusercontent.com/iamkanhaiyakumar" width="17%" /></a>
  </p>

<div align="center">
<p margin-right="10px 30px 100px 30px">

<a href="https://x.com/Kanhaiyakr01" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/twitter.svg" alt="Kanhaiyakr01" height="30" width="40" /></a>

<a href="https://www.linkedin.com/in/kanhaiyakumar01/" target="blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/linked-in-alt.svg" alt="https://https://www.linkedin.com/in/kanhaiyakumar01/" height="30" width="40" /></a>
</p>
</div>


## 👥 Maintainers

<p align="">
  <a href="https://github.com/GauravKesh" target = "_blank">
    <img src="https://avatars.githubusercontent.com/GauravKesh" alt="Gaurav Kesh" width="40" height="40" style="border-radius: 50%;"/>
  </a>
</p>



## 📑Code Of Conduct

This project and everyone participating in it is governed by the [Code of Conduct](https://github.com/vansh-codes/Gityzer/blob/master/CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.


<div align="center">

</div>

## 📚 Learn More

To deepen your understanding of Next.js, check out these valuable resources:

- **[Next.js Documentation](https://nextjs.org/docs)** - Explore Next.js features and API.
- **[Learn Next.js](https://nextjs.org/learn)** - Engage with an interactive tutorial to enhance your skills.
- **[Next.js GitHub Repository](https://github.com/vercel/next.js)** - Your feedback and contributions are always welcome!

## 🌐 Deploy on Vercel

The simplest way to deploy your Next.js app is through the **Vercel Platform**, created by the team behind Next.js. For more deployment options, refer to our [Next.js deployment documentation](https://nextjs.org/docs/deployment).



   ## 📝License

<img src="https://img.shields.io/badge/License-MIT-yellow.svg"/> <br> 
Gityzer is licensed under the terms of the MIT License. check out <a href="./LICENSE">LICENSE</a> for details. <img width=2300/>

<a name="support"></a>

 ## ⭐Support 

- 💰 Become our [Sponsor](https://github.com/sponsors/iamkanhaiyakumar)!
- ⭐ Star our Repo

   ## Contributors
  
  # 🫱🏼‍🫲🏼Big thanks to all the contributors! 🫱🏼‍🫲🏼

<a href="https://github.com/iamkanhaiyakumar/ai-content-generator/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=iamkanhaiyakumar/ai-content-generator" />
</a>

<p align="right">(<a href="#top">Back to top⬆️</a>)</p>

## ✨ README Improvement Notes

### 📌 Formatting Enhancements Needed
- Improve heading hierarchy for better readability
- Ensure consistent spacing between sections
- Use proper Markdown formatting for code blocks and lists
- Align all installation and usage steps properly

### 🚀 Suggested Structure Upgrade
- Introduction
- Features
- Tech Stack
- Installation
- Usage
- Project Structure
- Contribution Guidelines
- License

### 🛠️ Documentation Improvements
- Add badges (optional): build, license, contributors
- Add screenshots for better UI understanding
- Standardize code blocks for commands

### 🎯 Goal
Improve onboarding experience for new contributors and users by making README more structured, readable, and professional.

