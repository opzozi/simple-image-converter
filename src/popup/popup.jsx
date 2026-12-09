import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './popup.css';
import OptionsPanel from './OptionsPanel';
import { defaults, settingKeys } from '../settings';

const STORE_REVIEW_URL = 'https://chromewebstore.google.com/detail/simple-image-converter/clinbfiephmemllcffpddoabnknkaeki/reviews';
const DONATE_URL = 'https://www.paypal.com/donate/?hosted_button_id=KSNA8YZWGMDFG';
const themePreference = window.matchMedia('(prefers-color-scheme: dark)');

const t = (key, substitutions) => chrome.i18n.getMessage(key, substitutions);

function PopupApp() {
  const [settings, setSettings] = useState(null);
  const [activeView, setActiveView] = useState('home');
  const [systemDark, setSystemDark] = useState(themePreference.matches);
  const [error, setError] = useState(false);
  const darkMode = settings?.darkMode ?? systemDark;
  const format = settings?.outputFormat === 'jpeg' ? 'jpeg' : 'png';

  useEffect(() => {
    let active = true;
    const changesDuringLoad = {};
    function handleStorageChange(changes, area) {
      if (area !== 'sync') return;
      const updates = {};
      for (const key of settingKeys) {
        if (changes[key]) updates[key] = changes[key].newValue ?? defaults[key];
      }
      Object.assign(changesDuringLoad, updates);
      setSettings(current => current && { ...current, ...updates });
    }

    chrome.storage.onChanged.addListener(handleStorageChange);
    chrome.storage.sync.get(settingKeys).then(stored => {
      if (active) setSettings({ ...defaults, ...stored, ...changesDuringLoad });
    }).catch(() => {
      if (active) setError(true);
    });

    const handleThemeChange = event => setSystemDark(event.matches);
    themePreference.addEventListener('change', handleThemeChange);
    return () => {
      active = false;
      chrome.storage.onChanged.removeListener(handleStorageChange);
      themePreference.removeEventListener('change', handleThemeChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  async function saveSettings(updates) {
    setSettings(current => ({ ...current, ...updates }));
    setError(false);
    try {
      await chrome.storage.sync.set(updates);
    } catch {
      setSettings(current => ({
        ...current,
        ...Object.fromEntries(Object.entries(updates)
          .filter(([key, value]) => current[key] === value)
          .map(([key]) => [key, settings[key]]))
      }));
      setError(true);
    }
  }

  const saveSetting = (key, value) => saveSettings({ [key]: value });

  return (
    <main className="popup">
      <header className="popup-header">
        <img src="icons/icon48.png" alt="" width="34" height="34" />
        <h1>{t('popupTitle')}</h1>
        <button
          type="button"
          className="theme-button"
          aria-label={t('optionsDarkMode')}
          aria-pressed={darkMode}
          disabled={!settings}
          onClick={() => saveSetting('darkMode', !darkMode)}
        >
          <span className="icon-moon" aria-hidden="true" />
        </button>
      </header>

      <nav className="popup-nav" aria-label={t('popupTitle')}>
        {['home', 'settings'].map(view => (
          <button
            type="button"
            key={view}
            aria-current={activeView === view ? 'page' : undefined}
            onClick={() => setActiveView(view)}
          >
            {t(view === 'home' ? 'popupTabHome' : 'popupTabSettings')}
          </button>
        ))}
      </nav>

      {activeView === 'home' && (
        <div className="popup-content">
          <fieldset className="format-options" disabled={!settings}>
            <legend>{t('optionsFormat')}</legend>
            <div className="format-grid">
              {['png', 'jpeg'].map(option => (
                <label key={option} className="format-option">
                  <input
                    type="radio"
                    name="output-format"
                    value={option}
                    checked={format === option}
                    onChange={() => saveSetting('outputFormat', option)}
                  />
                  <span className="format-card">
                    <span className="format-heading">
                      <strong>{option.toUpperCase()}</strong>
                      <span className="format-indicator" aria-hidden="true" />
                    </span>
                    <span>{t(option === 'png' ? 'popupPngFormatHint' : 'popupJpegFormatHint')}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="popup-tip">
            <span className="tip-icon" aria-hidden="true">↖</span>
            <div>
              <strong>{t('popupImageAction')}</strong>
              <p>{t('popupImageActionHint', format.toUpperCase())}</p>
            </div>
          </div>

          <a className="pro-link" href="https://sic.opzozidev.com" target="_blank" rel="noopener noreferrer">
            <span className="icon-layers" aria-hidden="true" />
            <span>{t('batchConvert')}</span>
            <span className="pro-badge">PRO</span>
            <span className="link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      )}

      {activeView === 'settings' && (
        <OptionsPanel
          settings={settings}
          saveSetting={saveSetting}
          resetSettings={() => saveSettings({ ...defaults, darkMode: systemDark })}
          loadFailed={error && !settings}
        />
      )}
      {error && <p className="settings-error" role="alert">{t(settings ? 'popupSaveError' : 'popupLoadError')}</p>}

      <footer className="popup-footer">
        <span className="local-processing">
          <span className="icon-shield" aria-hidden="true">✓</span>
          {t('popupLocalProcessing')}
        </span>
        <details className="about">
          <summary>{t('popupAbout')}</summary>
          <div className="about-links">
            <strong>{t('popupTitle')}</strong>
            <span>{t('version')} {chrome.runtime.getManifest().version}</span>
            <a href={DONATE_URL} target="_blank" rel="noopener noreferrer">{t('donateButtonCompact')}</a>
            <a href={STORE_REVIEW_URL} target="_blank" rel="noopener noreferrer">{t('rateExtension')}</a>
            <a href="https://opzozidev.com" target="_blank" rel="noopener noreferrer">OpzoziDev</a>
            <a href="https://vaultpdf.opzozidev.com" target="_blank" rel="noopener noreferrer">Simple VaultPDF</a>
          </div>
        </details>
      </footer>
    </main>
  );
}

document.documentElement.lang = chrome.i18n.getUILanguage();
document.documentElement.dataset.theme = themePreference.matches ? 'dark' : 'light';
createRoot(document.getElementById('root')).render(<PopupApp />);
