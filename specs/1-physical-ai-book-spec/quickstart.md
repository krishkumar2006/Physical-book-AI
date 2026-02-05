# Quickstart Guide for Physical AI Book Development

## Prerequisites

Before you begin developing the Physical AI book, ensure you have the following installed:

- Node.js (version 18 or higher)
- npm or yarn package manager
- Git for version control
- A code editor (VS Code recommended)

## Setting up the Development Environment

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd docusaurus-book
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run start
   # or
   yarn start
   ```
   
   This will start the development server at `http://localhost:3000` and open it in your browser.

4. **Open files for editing:**
   The main files to edit are in the `docs/` directory, organized by chapters and lessons.

## Creating a New Chapter

1. **Create the chapter directory:**
   ```bash
   mkdir docs/chapterN
   ```

2. **Add the chapter content files:**
   ```bash
   touch docs/chapterN/intro-chapterN.md
   touch docs/chapterN/lesson1.md
   touch docs/chapterN/lesson2.md
   touch docs/chapterN/lesson3.md
   ```

3. **Add content to the files using MDX format, including hands-on activities and code examples.**

4. **Update the sidebar configuration in `sidebars.js` to include your new chapter:**
   ```javascript
   module.exports = {
     tutorialSidebar: [
       'intro',
       {
         type: 'category',
         label: 'Chapter N: Your Chapter Title',
         items: [
           'chapterN/intro-chapterN',
           'chapterN/lesson1',
           'chapterN/lesson2',
           'chapterN/lesson3'
         ],
       },
     ],
   };
   ```

## Creating a Lesson with Hands-On Activity

Each lesson should follow this structure:

```mdx
---
title: Lesson Title
description: Brief description of what the lesson covers
sidebar_position: 1
---

# Lesson Title

## Learning Objectives
- Objective 1
- Objective 2
- Objective 3

## Introduction

Your lesson content starts here...

## Hands-On Activity

### Activity Title

In this hands-on activity, you will...

#### Prerequisites
- Any specific requirements for the activity

#### Steps
1. Step 1 description
2. Step 2 description
3. Continue with all necessary steps

#### Expected Outcome
Description of what the user should see or achieve

#### Solution
<details>
<summary>Solution code (click to expand)</summary>

```python
# Example solution code
def example_function():
    return "Hello, Physical AI!"
```
</details>

## Summary
Recap of key concepts covered in this lesson.
```

## Building for Production

To build the site for production deployment:

```bash
npm run build
# or
yarn build
```

This will generate a `build/` directory with the static files ready for deployment.

## Running Tests

To run the project tests:

```bash
npm test
# or
yarn test
```

## Contributing Guidelines

1. **Content Guidelines:**
   - All content must align with the Physical AI Book Constitution
   - Each lesson must include hands-on activities
   - Examples must be reproducible by users
   - Content must be accessible to beginner-to-intermediate audiences

2. **File Structure:**
   - Chapters go in `docs/chapterN/`
   - Introduction content goes in `docs/intro/`
   - Tutorial content goes in `docs/tutorial/`
   - Images go in `static/img/`
   - Example code goes in `static/examples/`

3. **Docusaurus Best Practices:**
   - Use consistent heading levels
   - Include appropriate frontmatter in each document
   - Use Docusaurus-specific components where appropriate
   - Ensure content is responsive across devices

## Need Help?

- Check the [Docusaurus documentation](https://docusaurus.io/docs)
- Review the Physical AI Book Constitution
- Contact the development team if you have questions