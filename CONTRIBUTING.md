# Contributing to Simple Image Converter (Free)

Bug reports and focused improvements to the MIT-licensed Free edition are welcome. This repository does not contain the proprietary PRO Studio source. For PRO functionality or licensing help, use the [product website](https://sic.opzozidev.com/).

## Report a reproducible problem

Open a [GitHub issue](https://github.com/opzozi/simple-image-converter/issues) with:

- Browser name, version and operating system.
- Extension version and whether it is the public Free source build or Store installation.
- Input format, selected output format, relevant settings and steps to reproduce.
- Whether saving or copying failed, expected result and actual result.

Use a public or fictional sample image; remove personal details, private image URLs, credentials and license keys from logs and screenshots. For a privacy/security concern, contact the developer through the website before posting sensitive details publicly.

## Set up the Free project

Use a maintained Node.js LTS release, npm and desktop Chrome.

```sh
git clone https://github.com/opzozi/simple-image-converter.git
cd simple-image-converter
npm ci
npm run build
```

1. Open a separate development Chrome profile.
2. Visit `chrome://extensions`, enable Developer mode and choose **Load unpacked**.
3. Select `dist/`, which contains the generated manifest, popup and runtime assets.
4. Open the popup and exercise the image context menu on a normal web page.
5. For interactive development, run `npm run dev`. Reload the extension and refresh pages when necessary.

Do not commit `node_modules/`, `dist/`, local profiles, real images from personal browsing or secrets.

## Code map

| File / directory | Responsibility |
| --- | --- |
| [background.js](background.js) | Context menus, settings normalization, filenames, downloads and conversion fallbacks |
| [offscreen.js](offscreen.js) | Local Canvas conversion and offscreen clipboard path |
| [copy-helper.js](copy-helper.js) | Page clipboard handling and feedback |
| [src/popup](src/popup/) | Quick preferences and format switch |
| [src/options](src/options/) | Full options interface |
| [src/settings.js](src/settings.js) | Shared settings defaults |
| [_locales](_locales/) | Localized UI strings and notifications |
| [manifest.json](manifest.json) | Extension entry points and permissions |
| [build-extension.js](build-extension.js) and [postbuild.js](postbuild.js) | Assembly and build adjustments |

Keep conversion in the browser. Do not send images or private browsing URLs to an external processing service. Preserve transparency for PNG, explicitly fill transparent pixels for JPEG, and make sure resized dimensions remain positive. Keep source-image credentials under the existing setting; do not broaden permissions without discussing why. Do not add analytics or remote code.

## Check a change

Run the production build:

```sh
npm run build
```

There is no automated test command in the Free 1.3.6 manifest. Use a separate profile with test images and record the manual checks you performed.

| Scenario | Expected result |
| --- | --- |
| WebP and AVIF to PNG | Download opens as a PNG, with expected dimensions and transparency |
| Transparent image to JPEG | White background; selected quality is used |
| Maximum dimension | Aspect ratio retained, no zero-sized output |
| Copy selected image | Pasting works in an application that accepts an image; PNG fallback is acceptable |
| Save dialog cancellation | Cancellation is not incorrectly reported as a successful save |
| Change format | Context menu labels follow the saved format without duplicates |
| Filename patterns | Host comes from the source page where available; inline URLs use a clean fallback |
| Restricted pages | No prohibited content-script injection; meaningful error when copying is unavailable |
| Preferences | Settings persist, theme follows the configured preference, localized strings fit |

Use the [public transparent sample](https://sic.opzozidev.com/try-it.webp) and images you are authorized to process. Verify files by opening them, not only by checking extensions.

## Free release packaging

The existing release scripts assemble versioned ZIP files. Build a fresh production output before making a package. On environments with Bash, use:

```sh
npm run release
```

On Windows the repository includes [create-release.ps1](create-release.ps1). Inspect the script before running it to understand its build and output behavior. Check the archive's version and contents and load an extracted copy in a fresh Chrome profile. Release packages belong in [release/](release/); leave them out of unrelated documentation changes.

Only publish Free code and Free build artifacts to this public repository. PRO Studio source, private build outputs, licensing material and development secrets must remain outside it.

## Open a pull request

- Keep changes focused on one user-visible problem.
- Describe the behavior, include reproduction steps and state which checks actually passed.
- Include before/after screenshots for UI changes, using public examples.
- Update the README and [FEATURES.md](FEATURES.md) for changed controls; add user-facing changes to [CHANGELOG.md](CHANGELOG.md).
- Include translations if you add UI strings.
- Explain any manifest or data-handling change and check the privacy documentation.

Contributions to this public Free edition use the project's [MIT License](LICENSE).
