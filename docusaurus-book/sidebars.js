// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'quickstart',
    'intro',
    {
      type: 'category',
      label: 'Introduction to Physical AI',
      items: [
        'intro/chapter1',
        'intro/lesson1',
        'intro/lesson2',
        'intro/lesson3'
      ],
    },
    {
      type: 'category',
      label: 'Perception Systems in Physical AI',
      items: [
        'chapter1/intro-perception',
        'chapter1/sensors-data',
        'chapter1/sensor-fusion'
      ],
    },
    {
      type: 'category',
      label: 'Tutorials and Reference',
      items: [
        'tutorial/getting-started',
        'tutorial/hands-on-examples'
      ],
    },
    {
      type: 'category',
      label: 'Content Guidelines',
      items: [
        'guidelines/content-guidelines',
        'guidelines/content-review'
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
