# Changelog

This history covers the MIT-licensed Free edition in this repository. The Chrome Web Store distribution has its own version history and includes optional proprietary PRO Studio features as of version 1.5.0. For current Store release information, visit the [official product website](https://sic.opzozidev.com/).

[Free source releases](https://github.com/opzozi/simple-image-converter/releases) | [Versioned Free packages](release/)

## 1.3.6 — Popup design refresh (2026-12-09)

- **Popup** — PNG and JPEG choices are at the top, with a shorter right-click guide and a theme toggle.
- **Settings** — Quick controls and collapsible file and behavior settings share the same layout. The full settings page is still available.
- **Popup width** — The 420 px document width prevents the toolbar popup from shrinking around its contents.
- **Conversion** — Resizing keeps both dimensions at least one pixel and rejects invalid canvas output.
- **Clipboard** — If copying from the page fails, the extension tries its background fallback before showing an error.

## 1.3.5 (2026-09-16)
- **Settings scroll:** Settings tab scrolls to the bottom again (Save / Reset always reachable)
- **Popup build:** Removed unused Vite `modulepreload` links that caused Chrome/Vivaldi extension warnings

## 1.3.4 (2026-09-16)
- **Dark mode default**: Popup and Options now both follow the system preference when no saved setting exists
- **Inline images**: `data:` and `blob:` image URLs no longer leak into filenames; a clean `image-{date}-{time}` style name is used instead

## 1.3.3 (2026-09-01)
- **Settings:** Saving output format from the options page now updates the context menu immediately
- **Locales:** Updated batch feature tooltip strings (EN/DE/HU)
- **Cleanup:** Removed export artifacts and internal documentation not needed in the public repository

## 1.3.2 (2026-08-17)
- **JPEG transparency**: Transparent pixels are composited onto a white background before JPEG export (PNG is unchanged)
- **Protected pages**: No script injection on Chrome-internal pages or the Chrome Web Store; save still runs when the image URL is fetchable; copy falls back to the offscreen clipboard or a localized message
- **Offscreen conversion**: The `offscreen` permission is now required so conversion no longer depends on injecting a canvas into the current tab
- **Clipboard**: If the browser rejects `image/jpeg` on the clipboard, copy falls back to PNG
- **Filenames**: Country-code domains such as `example.co.uk` now use the site name instead of `co`
- **Settings reset**: Dark mode is stored explicitly on reset instead of being left undefined
- **Cleanup**: Removed unused `web_accessible_resources`, dead offscreen `postMessage` handler, and mixed-language changelog text

## 1.3.1
- Fixed duplicate context menu items on reload
- Included Vite chunk files in the release package

## 1.3.0 (2026-01-05)
- **React Migration**: Complete migration to React for all UI components
  - Options page rebuilt with React
  - Popup rebuilt with React and tabbed interface (Home/Settings)
- **Quick Format Toggle**: New feature in popup home tab
  - Instantly switch between PNG and JPEG output format
  - Real-time context menu updates when format changes
  - Visual indicator showing current format
  - Localized interface (EN/DE/HU)
- **UI Improvements**:
  - Tabbed popup interface with Home and Settings tabs
  - Improved dark mode persistence across tabs
  - Localized tab names (EN/DE/HU)
  - Professional color scheme replacing purple gradient
- **Technical Improvements**:
  - Vite build system
  - Improved code organization

## 1.2.0
- **Modern Settings UI**: Complete redesign of options page with iOS-style toggles, modern form elements, and dark mode support
  - Manual dark mode toggle (in addition to system preference)
  - Clean, professional card-based layout
  - Responsive design for all screen sizes
- **Smart Filename Generation**: Uses page URL (not CDN) as primary source for site name in filenames
  - Automatically detects website name even when images are hosted on CDNs (fbcdn, aws, shopify, etc.)
  - Removes common prefixes (www, m, cdn, static, media, img) and TLDs for cleaner filenames
- **Improved Error Handling**: Better user feedback for download errors
  - Separate messages for user cancellation vs. actual errors
  - Localized error messages (en/de/hu)
- **UI Improvements**:
  - Fixed popup scrollbar issue - now displays as clean static card
  - Added "Rate Extension" link in popup footer
  - Updated popup feature descriptions to reflect JPEG support and smart filenames
- **Bug Fixes**:
  - Fixed duplicate context menu ID errors on extension reload
  - Improved context menu initialization on browser startup
  - Better handling of edge cases in filename generation

## 1.1.1
- Bug fixes and stability improvements

## 1.1.0
- Added "Copy Image as PNG" context menu; PNG copy now CORS-safe via offscreen conversion
- Added localized toasts for copy success/error (en/de/hu)
- Updated popup features, README files, and manifest to reflect the new capability
- Clipboard permission (`clipboardWrite`) added; content script registered for copy handling

## 1.0.0
- Initial release: convert and save images as PNG via context menu
