<p align="center">
  <img src="icons/icon128.png" width="92" height="92" alt="Simple Image Converter icon">
</p>

<h1 align="center">Simple Image Converter</h1>
<p align="center">Save WebP and AVIF images as PNG or JPEG directly from Chrome's right-click menu.</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki"><img src="https://img.shields.io/chrome-web-store/v/clinbfiephmemllcffpddoabnknkaeki" alt="Chrome Web Store version"></a>
  <a href="package.json"><img src="https://img.shields.io/github/package-json/v/opzozi/simple-image-converter?label=Free%20source" alt="Free source version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/opzozi/simple-image-converter" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki"><strong>Install in Chrome</strong></a> |
  <a href="https://sic.opzozidev.com/">Website</a> |
  <a href="CHANGELOG.md">Changelog</a> |
  <a href="CONTRIBUTING.md">Contributing</a> |
  <a href="README_HU.md">Magyar</a>
</p>

![The current Chrome Web Store edition popup with PNG and JPEG choices](media/readme/popup.png)

The fastest way to prepare a web image for an application that expects PNG or JPEG is often to avoid a separate converter altogether. Simple Image Converter puts the conversion in the context menu: choose a format, right-click an image, then save or copy the converted result. Conversion runs locally in Chrome; retrieving the original web image may require an internet connection.

## Free and PRO Studio

| | Free | PRO Studio (optional) |
| --- | --- | --- |
| Convert individual supported web images | PNG / JPEG | PNG / JPEG |
| Copy an image to the clipboard | Included | Included |
| Quality, resize and filename settings | Included | Included |
| Batch folders and ZIP export | No | Included |
| Crop, compare, adjust and watermark | No | Included |
| Reusable workflows | No | Included |
| License | MIT, no account required | Separate proprietary subscription |

**This repository contains the MIT-licensed Free edition, currently version 1.3.6.** The current Chrome Web Store edition (1.5.0) includes an optional PRO Studio upgrade. The version used on the store is separate from the public source release; PRO Studio source code is not part of this repository. See the [product website](https://sic.opzozidev.com/) for the current PRO details and licensing terms.

The screenshots in this document depict the current Store edition's Free workflow; the public source edition may have minor UI differences.

## Install

### Chrome Web Store

1. Install from the [official listing](https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki).
2. Open the extension popup and select PNG or JPEG.
3. Right-click a supported web image and choose **Save Image as PNG/JPEG** or **Copy Image as PNG/JPEG**.
4. Save the new file or paste the image into your destination application.

### Install the Free source edition

Download the [1.3.6 release](https://github.com/opzozi/simple-image-converter/releases/tag/v1.3.6) or use the [packaged Free ZIP](release/simple-image-converter-v1.3.6.zip). Extract it, enable Developer mode at `chrome://extensions`, choose **Load unpacked** and select the directory containing `manifest.json`.

## Common workflows

### Convert WebP or AVIF without a separate app

![Conversion example showing a web image saved as PNG](media/readme/conversion.png)

Choose PNG, right-click the original image, and save it. This is useful when inserting web images into documents, editing photographs in older software, or preparing assets for a CMS that does not accept the source format. If the original is unavailable, try opening the image in a new tab before converting.

### PNG or JPEG?

| Format | Choose it when |
| --- | --- |
| PNG | You need lossless output or a transparent background. |
| JPEG | You prefer a smaller photo file and do not need transparency. |

JPEG has no alpha channel. Transparent areas are filled with white before encoding. The quality setting controls JPEG compression; it does not restore lost detail in the original image. Clipboard export may fall back to PNG if Chrome rejects a JPEG clipboard item.

Try the [interactive format example](https://sic.opzozidev.com/) on the website, or open the [original transparent WebP sample](https://sic.opzozidev.com/try-it.webp).

### Set defaults for repeat tasks

![Settings panel with output format, JPEG quality and maximum image size](media/readme/settings.png)

The Free extension offers a format switch and configuration for JPEG quality, maximum dimension, filename pattern, save dialog, notifications and requests that include credentials. When maximum dimension is set to zero, the source size is retained; otherwise images are scaled down proportionally without enlarging them.

The default filename pattern is:

```text
{siteShort}-{name}-{date}-{time}.{ext}
```

| Token | Meaning |
| --- | --- |
| `{siteShort}` | Short website name, based on the page rather than its image CDN |
| `{site}` | Cleaned site hostname |
| `{name}` | Original image filename where available |
| `{date}`, `{time}` | Local date and time |
| `{ext}` | Output extension (png or jpg) |

The extension uses a clean fallback name for inline image URLs. The UI supports English, German and Hungarian, plus light and dark themes. See [FEATURES.md](FEATURES.md) for the full Free settings reference.

## Privacy and limitations

Image decoding, scaling and encoding use local browser APIs rather than a remote converter. The Free source does not send converted images to an external processing server. It fetches the selected source image from its original host, which may involve an ordinary HTTP request and site credentials when enabled. Local settings are stored by Chrome.

- Some sites require sign-in, expire image URLs or prevent access to the original image. A failed fetch is not a successful conversion.
- Chrome's internal pages and Web Store restrict content-script injection. Saving may still work when the source image is fetchable; clipboard copying may be unavailable.
- The extension supports images Chrome can decode. Large images can consume substantial browser memory; no fixed performance guarantee is implied.
- Chrome and compatible Chromium browsers are the intended platforms; Firefox and Safari builds are not provided.
- PRO licensing requires an internet connection to check the license key with Gumroad. Images are not uploaded to Gumroad. See the [current Store edition privacy policy](https://sic.opzozidev.com/privacy) and the [Free source policy](PRIVACY.md).

<details>
<summary>Why the Free edition needs these permissions</summary>

| Permission | Purpose |
| --- | --- |
| `contextMenus` | Add save and copy commands to the image context menu |
| `downloads` | Save the converted image |
| `offscreen` | Decode and encode images with Canvas in an extension document |
| `clipboardWrite` | Copy the converted image |
| `storage` | Persist format, size, quality and other preferences |
| `scripting` and `<all_urls>` | Coordinate supported page operations, feedback and source image access |

</details>

## Build and develop the Free edition

Requires Node.js and npm (a supported LTS release is recommended).

```sh
git clone https://github.com/opzozi/simple-image-converter.git
cd simple-image-converter
npm ci
npm run build
```

Load the generated `dist/` directory as an unpacked Chrome extension in a separate test profile. During development, `npm run dev` watches the source and rebuilds it. Reload the extension and refresh test pages after changing the manifest or content script.

<details>
<summary>How the conversion works</summary>

```mermaid
flowchart LR
    Menu[Image context menu] --> Worker[MV3 service worker]
    Worker --> Offscreen[Offscreen document]
    Offscreen --> Canvas[Decode, resize, encode]
    Canvas --> Worker
    Worker --> Save[Downloads API]
    Worker --> Copy[Clipboard path]
```

The service worker receives the context-menu event and coordinates the request. The offscreen document fetches the image, decodes it into a browser image, and uses Canvas to create the requested output. Supported in-page and clipboard fallbacks handle browser-specific restrictions.

| Path | Responsibility |
| --- | --- |
| [manifest.json](manifest.json) | Manifest V3 entry points and permissions |
| [background.js](background.js) | Context menus, downloads, filenames and fallbacks |
| [offscreen.js](offscreen.js) | Image fetching, local conversion and clipboard fallback |
| [copy-helper.js](copy-helper.js) | In-page clipboard operations and feedback |
| [src/popup](src/popup/) | React popup and quick settings |
| [src/options](src/options/) | Full settings interface |
| [src/settings.js](src/settings.js) | Default settings |
| [_locales](_locales/) | English, German and Hungarian translations |
| [build-extension.js](build-extension.js) | Build packaging assembly |

</details>

The [contributing guide](CONTRIBUTING.md) explains the manual regression checklist and release process. The Free edition has no automated test script in its current package manifest.

## Support and contributions

- [Open an issue](https://github.com/opzozi/simple-image-converter/issues) with a reproducible Free-edition bug or suggestion.
- [Contribute to the Free edition](CONTRIBUTING.md).
- [Review the extension](https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki) if it has helped your workflow.
- [Visit the official product website](https://sic.opzozidev.com/) for PRO support and licensing. Never include your license key in an issue.
- [Support the project](https://www.paypal.com/donate/?hosted_button_id=KSNA8YZWGMDFG) with an optional donation.

The public Free source is licensed under the [MIT License](LICENSE), with copyright and license notice retained in copies or distributions. PRO Studio is proprietary and separately licensed; the MIT license for this repository does not grant rights to the PRO source or its separately licensed components.
