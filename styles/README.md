# Site styles

`public/tailwind.css` is generated. After adding or changing Tailwind classes in any page, rebuild it and commit the result:

```
cd styles
npm install
npm run build
```

Hand-written styles are in `public/style.css`.

`npm run build` also adds a version number to the script and style links in every page. Run `node styles/stamp.js` after changing only `public/style.css` or `public/site.js`.
