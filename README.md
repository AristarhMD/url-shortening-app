# Frontend Mentor - URL shortening API landing page solution

This is a solution to the [URL shortening API landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Running locally](#running-locally)
  - [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- Shorten any valid URL
- See a list of their shortened links, even after refreshing the browser
- Copy the shortened link to their clipboard in a single click
- Receive an error message when the "Shorten It!" button is clicked if the input field is empty

### Features

- **Link shortening** – paste a URL and press **Shorten It!**. The link is sent to a link-shortening API, and the original and shortened links are added to a list under the form.
- **Validation messages** – an empty field gets a red outline and a "Please add a link" message. Submitting a link that is already in the list is rejected with a message instead of creating a duplicate.
- **One-click copy** – each result has a **Copy** button. After a click the button turns dark purple, reads "Copied!" and is disabled, and only the most recently copied link shows that state.
- **Long links stay tidy** – the original URL is truncated with an ellipsis, and the shortened link opens in a new tab.
- **Responsive layout** – a hamburger menu on mobile and tablet, and an inline navigation from the `xl` breakpoint. The mobile menu is a card with the links, **Login** and **Sign Up**, and it closes with the X button, a click outside it, or a click on any item.
- **Landing page sections** – the hero, the shortening form overlapping the edge of the hero, three "Advanced Statistics" cards joined by a line (staggered on desktop), a "Boost your links today" banner and a footer with link columns and social icons.
- **Hover and active states** – buttons lighten to a pale teal, navigation links darken, and the footer links and social icons turn teal.
- **Design system in CSS** – the palette, the Poppins font and the twelve text presets from the design are defined once in `index.css`.

### Screenshot

![Desktop view with a shortened link](./preview/desk-url-ok.png)
![Desktop view after copying a shortened link](./preview/desk-url-ok-copied.png)
![Desktop view with the empty-field error](./preview/desk-url-error.png)
![Mobile view](./preview/mob-nav.png)
![Mobile navigation menu open](./preview/mob-nav-open.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

### Running locally

No API key or `.env` file is needed. The app calls the `lnk.ua` link-creation endpoint with its public token.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# lint the code
npm run lint

# create a production build in dist/
npm run build

# preview the production build
npm run preview
```

### Project structure

```
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── preview                        # Screenshots used in this README
├── public
│   └── images                     # Logo, icons, illustration and section backgrounds
└── src
    ├── main.jsx                   # App entry point
    ├── index.css                  # Tailwind import, theme tokens, text presets
    └── components
        ├── App.jsx                # Page composition
        ├── Header.jsx             # Logo, desktop nav, mobile menu
        ├── HeroSection.jsx
        ├── LinkSection.jsx        # Shorten form, validation, API call, results list
        ├── StatisticSection.jsx   # "Advanced Statistics" heading and cards
        ├── ActSection.jsx         # "Boost your links today" banner
        ├── FooterSection.jsx
        └── reusable
            ├── LinkCard.jsx       # One shortened link with its Copy button
            ├── StatisticCards.jsx
            ├── FooterLits.jsx     # Footer link columns
            ├── FooterSocials.jsx  # Social icons
            └── Logo.jsx
```

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library (`useState` and `useEffect`)
- [Vite](https://vite.dev/) - Dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) - Utility-first styling with design tokens defined in CSS
- Fetch API with `async` / `await`
- Clipboard API
- CSS Grid
- Flexbox
- Mobile-first workflow
- [ESLint](https://eslint.org/) - Flat config with the React Hooks and React Refresh rules
- [Poppins](https://fonts.google.com/specimen/Poppins) - Typeface from Google Fonts
- [lnk.ua](https://lnk.ua) - Link-shortening API

### What I learned

**Sending data to an API with `fetch`.** Creating a short link is a `POST` request with a JSON body. `fetch` doesn't reject on HTTP errors, so the response is checked with `res.ok` before reading the result:

```jsx
const res = await fetch("https://lnk.ua/api/v1/link/create", {
  method: "POST",
  headers: {
    Authorization: "Bearer public",
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ link: inputData }),
});

if (!res.ok) throw new Error("Failed to fetch short url");

const data = await res.json();
const link = data.result.lnk;
```

**A card that overlaps two sections.** The form sits exactly on the edge between the white hero and the grey section below. The wrapper is `relative` with top padding, and the form is pulled out of the flow with `absolute` and moved up by half of its own height, so it works whatever height it ends up with on each breakpoint:

```jsx
<div className="mx-auto ... relative pt-26 flex flex-col gap-6 mb-18">
  <form className="absolute w-full top-0 -translate-y-1/2 ... rounded-[10px] bg-purple-950 bg-[url(/images/bg-shorten-mobile.svg)] md:bg-[url(/images/bg-shorten-desktop.svg)] ...">
```

**Error styling from `aria-invalid`.** The input's `aria-invalid` attribute is driven by the error state, and Tailwind's `aria-invalid:` variants turn it into the red ring and the red placeholder. The accessibility attribute and the visual state can't drift apart:

```jsx
<input
  aria-invalid={Boolean(errorInput)}
  className="... aria-invalid:ring-inset aria-invalid:ring-red-400 aria-invalid:ring-[3px] aria-invalid:placeholder:text-red-400/50"
/>
```

**Updating one item in a list.** Every link gets an id from `crypto.randomUUID()`, which is used as the React `key` and to find the right item. Copying maps over the list immutably: the clicked link becomes "copied", and the previously copied one is reset:

```jsx
const handleCopy = (id) => {
  setShortUrls((prev) =>
    prev.map((url) => {
      if (url.id === id) return { ...url, copied: true };
      if (url.id === lastCopiedId) return { ...url, copied: false };
      return url;
    }),
  );
  setLastCopiedId(id);
};
```

**Truncating text inside a flex layout.** `truncate` alone doesn't work on a flex child, because flex items refuse to shrink below their content's width. Adding `min-w-0` on the text and on its flex container lets the long URL shrink and show an ellipsis:

```jsx
<div className="w-full flex flex-col ... xl:flex-1 min-w-0">
  <p className="text-gray-900 inline w-full min-w-0 truncate">
    {data.initLink}
  </p>
  {/* ...shortened link */}
</div>
```

### Continued development

- **Persist the links** – the list only lives in React state, so a refresh clears it, although the challenge asks for links to survive a reload. Saving the array in `localStorage` (and reading it back as the initial state) would fix that.
- **Request handling in `LinkSection.jsx`**
  - The API call runs in a `useEffect` that depends on `inputData`, although it's really a response to a submit event. It would be simpler as an `async` call inside `handleSubmit`.
  - Failures are only logged with `console.error`. The input has already been cleared, nothing is shown to the user, and there's no loading state.
  - After a failed request, `inputData` keeps the failed URL, so submitting the same URL again sets the same state and the effect doesn't re-run. The only way to retry is to reload or change the link.
  - Show an error message and a loading state, and handle the case where the third-party API is down or rate-limited.
- **Validation** – only an empty field is checked, so any text is sent to the API. Checking with `new URL()` (or `type="url"`) and trimming / normalising the value before the duplicate check would be more reliable. Fix the "Already shorted" message and the `doubels` variable name.
- **Copying** – `navigator.clipboard.writeText()` returns a promise that can reject (for example outside a secure context), so it should be awaited and handled. The "Copied!" state also never resets on its own; a short timeout would bring the button back.
- **Accessibility**
  - The input's `<label>` has no text, so the field has no accessible name. Add a visually hidden label or an `aria-label`.
  - `aria-invalid` is set on a `<p>` and a `<div>`, where it has no meaning. Announce the message with `role="alert"` or `aria-live`, and link it to the input with `aria-describedby`.
  - The mobile menu's items are `<li>` and `<button>` elements with no destinations. The hamburger and close buttons need `aria-label`s and `aria-expanded`, and <kbd>Esc</kbd> should close the menu.
  - The logo is a `<button>` that does nothing, so it should be a link. The statistic icons use `alt="icon"`; since the headings describe them, `alt=""` is enough.
- **Logo colour** – `Logo.jsx` uses `fill-grey-900`, but the theme colour is called `gray`, so no style is generated and the header logo renders black instead of `gray-900`. Changing it to `fill-gray-900` fixes it.
- **Cleanup**
  - Delete the unused `.env` file: `VITE_SHORTURL` isn't read anywhere in the code.
  - Remove the unused files in `public/images` (`logo.svg`, `favicon-32x32.png` and the `icon-*.svg` files, since the icons are inlined in the components).
  - Rename the `HeroSection` function inside `Header.jsx` to `Header`.
  - Move the data arrays in `StatisticCards.jsx` and `FooterLits.jsx` out of the components, and replace the `card.idx === "2SC"` checks with the array index.

### Useful resources

- [React documentation](https://react.dev/) - Reference for state, effects and lists.
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) - Why work triggered by an event belongs in the event handler.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) - Covers the v4 CSS-first setup with `@theme` and `@utility`.
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) - Sending `POST` requests and checking responses.
- [MDN: Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API) - Copying text to the clipboard.

## Author

- GitHub - [@Victor Nani](https://github.com/AristarhMD)
- Frontend Mentor - [@Victor Nani](https://www.frontendmentor.io/profile/AristarhMD)
- LinkedIn - [@Victor Nani](https://www.linkedin.com/in/victor-nani-4b7a13179/)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge, the design and the starter assets.
