/// <reference types="vite/client" />

// CSS declarations (for side-effect imports)
declare module '*.css';

// CSS module declarations
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
