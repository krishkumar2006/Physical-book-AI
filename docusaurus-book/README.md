# Physical AI Book

The Physical AI Book is an educational resource that bridges artificial intelligence and the physical world. This book provides hands-on learning experiences for beginners to intermediate practitioners interested in Physical AI concepts.

## About

Physical AI represents the integration of artificial intelligence techniques with physical systems. This includes everything from robots that can navigate real environments to smart devices that understand and interact with the physical world around them. This book takes a hands-on approach to learning these concepts, with practical examples and reproducible experiments.

## Getting Started

### Installation

```bash
yarn
```

Or using npm:

```bash
npm install
```

### Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Project Structure

- `docs/` - All book content organized by chapters and lessons
- `src/` - Custom React components and styling
- `static/` - Static assets like images and downloadable resources
- `docusaurus.config.js` - Site configuration
- `sidebars.js` - Navigation structure

## Contributing

We welcome contributions to the Physical AI Book! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes following the [Content Guidelines](docs/guidelines/content-guidelines.md)
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

Please ensure your contributions align with the Physical AI Book Constitution, emphasizing:
- Hands-on learning experiences
- Beginner-to-intermediate accessibility
- Practical applications over abstract theory
- Docusaurus documentation excellence
- Integration-focused approach
- Experimentation and reproducibility

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

Special thanks to the Docusaurus team for providing an excellent framework for documentation sites.
