# webdriverio-jasmine

WebdriverIO 10 study project: end-to-end specs written with the Jasmine framework, running in Chrome.

## Requirements

- Node.js 22.23.4, 24.22.1 or 26.12.1, or a later release of these lines (WebdriverIO 10 requirement)
- Google Chrome. WebdriverIO downloads the matching Chromedriver on the first run.

## Run

```sh
npm install
npm run wdio
```

To run a single spec:

```sh
npm run wdio -- --spec test/specs/example.e2e.js
```

## Dependency overrides

`package.json` forces patched versions of two transitive dependencies:

- `glob` 14 and `minimatch` 11: Jasmine 6 and `readdir-glob` still allow the vulnerable `glob` 13 and `minimatch` 10.

Remove an override once the packages that depend on it allow the patched version on their own.

`npm audit` still reports `domutils`, `parse5` and `css-what` advisories, all through `cheerio` 1.2.0. The fixes need new major versions that the published `cheerio` does not support yet, so they cannot be forced. WebdriverIO only loads `cheerio` for `getHTML()` with shadow-root piercing, which these specs do not use. `npm update` picks up the fix once a new `cheerio` release ships.
