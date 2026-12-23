# Simple Image Converter

Chrome-bővítmény webes képek PNG vagy JPEG formátumba alakításához. Válassz formátumot, kattints jobb gombbal a képre, majd mentsd vagy másold a vágólapra.

**A nyilvános GitHub-projekt a Free kiadás forrását tartalmazza (1.3.6), MIT-licenc alatt.** A Chrome Web Store újabb, 1.5.0-s kiadása az ingyenes funkciók mellett opcionális, fizetős PRO Studio funkciókat is kínál. A PRO forráskódja nem része ennek a nyilvános repónak.

[Töltse le a Chrome Web Store-ból](https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki) | [Weboldal](https://sic.opzozidev.com/) | [Angol dokumentáció](README.md)

## Használat

1. Telepítsd a bővítményt és nyisd meg a felugró ablakot.
2. Válassz PNG vagy JPEG formátumot.
3. Jobb kattintás a támogatott webes képen, majd mentés vagy másolás.
4. A beállítások között módosíthatod a JPEG-minőséget, a maximális képméretet, a fájlnevet és az értesítéseket.

A PNG megőrzi az átlátszóságot; JPEG esetén a háttér fehér. A képfeldolgozás helyben történik, a forráskép letöltéséhez viszont szükség lehet az internetre. A fizetős kiadás licencellenőrzése külön hálózati művelet.

## Free forrásból telepítés

```sh
git clone https://github.com/opzozi/simple-image-converter.git
cd simple-image-converter
npm ci
npm run build
```

A Chrome `chrome://extensions` oldalán engedélyezd a fejlesztői módot, és a kicsomagolatlan bővítménynél válaszd a `dist/` mappát.

A részletes használati útmutató, képek, fejlesztői információk és korlátozások az [angol README-ben](README.md) találhatók.

[Verziótörténet](CHANGELOG.md) | [Fejlesztői útmutató](CONTRIBUTING.md) | [Adatvédelem](https://sic.opzozidev.com/privacy) | [MIT-licenc](LICENSE)
