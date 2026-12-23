# Free edition feature reference

This document describes the public MIT-licensed source, version 1.3.6. The Store edition has additional optional proprietary PRO Studio tools; see the [product website](https://sic.opzozidev.com/) for that separate offering.

## Conversion

- Inputs: image formats supported by the browser's image decoder, including WebP, AVIF, JPEG and PNG.
- Outputs: PNG (lossless, alpha preserved) and JPEG (lossy, transparency composited onto white).
- Canvas conversion runs locally in an offscreen extension document; a supported in-page fallback is available.
- Resize proportionally when a maximum dimension is configured. A value of zero retains original dimensions.

## Saving and clipboard

The right-click menu reflects the configured output format. Downloads use the configured filename pattern and optional Save As prompt. Copy operations use the page clipboard path or background fallback. JPEG clipboard writes may fall back to PNG.

## Settings

| Setting | Default / range |
| --- | --- |
| Output | PNG |
| JPEG quality | 90%; adjustable from 50% to 100% |
| Maximum dimension | 0 (original size); 0-8000 px |
| Filename | `{siteShort}-{name}-{date}-{time}.{ext}` |
| Save As prompt | Enabled |
| Notifications | Enabled; 2000 ms |
| Focus wait | 50 ms |
| Fetch with credentials | Enabled; can be disabled |
| Theme | System preference unless overridden |

Filename tokens: `{siteShort}`, `{site}`, `{name}`, `{date}`, `{time}`, `{ext}`. Source page hostname takes precedence over CDN hostname where available. Inline image URLs have a clean fallback name.

The React popup and full options page support English, German and Hungarian.

## Permissions and limits

Conversion itself is local and does not upload the image to a converter. It may retrieve the original content from the image host, including site credentials when enabled. Chrome restricts injection on certain internal and store pages; clipboard operations may be unavailable there. Very large or inaccessible files can fail. The Free source has no batch conversion or PRO license workflow.

See the [README](README.md) for examples and the permission table, and the [contributing guide](CONTRIBUTING.md) for build and manual tests.
