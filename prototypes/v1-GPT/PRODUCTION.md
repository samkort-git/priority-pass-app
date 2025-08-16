# Production Setup Notes

This folder is a **prototype** that uses CDNs and Babel Standalone. For production:

- **Tailwind CSS**: install and build with PostCSS or Tailwind CLI.
  ```bash
  npm i -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  # configure tailwind.config.js -> content: ["./*.html", "./src/**/*.{js,jsx,ts,tsx}"]
  # import Tailwind directives in ./src/index.css then build:
  npx tailwindcss -i ./src/index.css -o ./dist/output.css --minify
  ```

- **React JSX**: transpile with a bundler (Vite, CRA, Next.js). Example with **Vite**:
  ```bash
  npm create vite@latest airport-journey -- --template react
  cd airport-journey
  npm i
  npm run dev
  # move the App code from prototype/app.js into src/App.jsx
  # add Tailwind using the guide above
  ```
