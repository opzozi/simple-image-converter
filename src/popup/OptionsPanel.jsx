import React, { useEffect, useRef, useState } from 'react';
import FilenamePattern from '../FilenamePattern';
import { defaults } from '../settings';

const SIZE_PRESETS = [0, 2048, 1600, 1024];
const t = key => chrome.i18n.getMessage(key);

function boundedNumber(value, min, max, fallback) {
  const number = parseInt(value, 10);
  return Number.isNaN(number) ? fallback : Math.min(max, Math.max(min, number));
}

function NumberSetting({ id, label, value, min, max, unit, onCommit }) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);

  function commit() {
    const next = boundedNumber(draft, min, max, value);
    setDraft(String(next));
    if (next !== value) onCommit(next);
  }

  return (
    <div className="setting-row setting-label">
      <label htmlFor={id}>{label}</label>
      <span className="setting-number">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={draft}
          onChange={event => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }}
        />
        <span>{unit}</span>
      </span>
    </div>
  );
}

function ResizeSetting({ value, onCommit }) {
  const [custom, setCustom] = useState(false);
  const showCustom = custom || !SIZE_PRESETS.includes(value);

  function selectSize(event) {
    const selection = event.target.value;
    setCustom(selection === 'custom');
    if (selection !== 'custom') onCommit(Number(selection));
  }

  return (
    <>
      <div className="setting-row setting-label">
        <label htmlFor="popup-resize-max">{t('popupResizeMax')}</label>
        <select id="popup-resize-max" value={showCustom ? 'custom' : value} onChange={selectSize}>
          {SIZE_PRESETS.map(size => (
            <option key={size} value={size}>{size === 0 ? t('popupOriginalSize') : `${size} px`}</option>
          ))}
          <option value="custom">{t('popupCustomSize')}</option>
        </select>
      </div>
      {showCustom && (
        <>
          <NumberSetting
            id="popup-custom-size"
            label={t('popupCustomSize')}
            value={value}
            min={0}
            max={8000}
            unit="px"
            onCommit={onCommit}
          />
          <p className="field-hint">{t('optionsResizeHint')}</p>
        </>
      )}
    </>
  );
}

function SettingSwitch({ label, checked, onChange }) {
  return (
    <label className="setting-row setting-label">
      <span>{label}</span>
      <input
        className="setting-switch"
        type="checkbox"
        role="switch"
        checked={Boolean(checked)}
        onChange={event => onChange(event.target.checked)}
      />
    </label>
  );
}

function FilenameSetting({ value, onCommit }) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  function submit(event) {
    event.preventDefault();
    const next = draft.trim() ? draft : defaults.filenamePattern;
    setDraft(next);
    if (next !== value) onCommit(next);
  }

  return (
    <form className="filename-setting" onSubmit={submit}>
      <FilenamePattern value={draft} onChange={setDraft} />
      <button className="setting-button" type="submit" disabled={draft === value}>{t('optionsSaveButton')}</button>
    </form>
  );
}

function QualitySetting({ quality, onCommit }) {
  const [preview, setPreview] = useState(quality);
  const slider = useRef(null);

  useEffect(() => setPreview(quality), [quality]);
  useEffect(() => {
    const input = slider.current;
    const commit = () => onCommit(Number(input.value) / 100);
    input.addEventListener('change', commit);
    return () => input.removeEventListener('change', commit);
  }, [onCommit]);

  return (
    <div className="setting-row quality-setting">
      <div className="setting-label">
        <label htmlFor="popup-jpeg-quality">{t('popupJpegQuality')}</label>
        <output htmlFor="popup-jpeg-quality">{preview}%</output>
      </div>
      <input
        ref={slider}
        id="popup-jpeg-quality"
        type="range"
        min="50"
        max="100"
        value={preview}
        onChange={event => setPreview(Number(event.target.value))}
      />
    </div>
  );
}

export default function OptionsPanel({ settings, saveSetting, resetSettings, loadFailed }) {
  if (!settings) {
    return loadFailed ? null : <p className="popup-content">{t('optionsLoading')}</p>;
  }

  const resizeMax = boundedNumber(settings.resizeMax, 0, 8000, defaults.resizeMax);
  const storedQuality = Number(settings.jpegQuality);
  const qualityPercent = storedQuality > 1 ? storedQuality : storedQuality * 100;
  const quality = Number.isFinite(qualityPercent) ? Math.min(100, Math.max(50, Math.round(qualityPercent))) : 90;

  return (
    <div className="popup-content quick-settings">
      <h2>{t('popupQuickSettings')}</h2>
      <div className="setting-row setting-label">
        <label htmlFor="popup-output-format">{t('optionsFormat')}</label>
        <select
          id="popup-output-format"
          value={settings.outputFormat === 'jpeg' ? 'jpeg' : 'png'}
          onChange={event => saveSetting('outputFormat', event.target.value)}
        >
          <option value="png">PNG</option>
          <option value="jpeg">JPEG</option>
        </select>
      </div>
      {settings.outputFormat === 'jpeg' && (
        <QualitySetting quality={quality} onCommit={value => saveSetting('jpegQuality', value)} />
      )}
      <ResizeSetting value={resizeMax} onCommit={value => saveSetting('resizeMax', value)} />
      <SettingSwitch label={t('popupSaveAs')} checked={settings.saveAsPrompt}
        onChange={value => saveSetting('saveAsPrompt', value)} />

      <details className="settings-section">
        <summary>{t('optionsSectionFiles')}</summary>
        <FilenameSetting
          value={settings.filenamePattern || defaults.filenamePattern}
          onCommit={value => saveSetting('filenamePattern', value)}
        />
        <SettingSwitch label={t('optionsFetchCredentials')} checked={settings.fetchWithCredentials}
          onChange={value => saveSetting('fetchWithCredentials', value)} />
      </details>

      <details className="settings-section">
        <summary>{t('optionsSectionBehavior')}</summary>
        <SettingSwitch label={t('optionsToastEnabled')} checked={settings.toastEnabled}
          onChange={value => saveSetting('toastEnabled', value)} />
        {settings.toastEnabled && (
          <NumberSetting
            id="popup-toast-duration"
            label={t('optionsToastDuration')}
            value={boundedNumber(settings.toastDurationMs, 500, 10000, defaults.toastDurationMs)}
            min={500}
            max={10000}
            unit="ms"
            onCommit={value => saveSetting('toastDurationMs', value)}
          />
        )}
        <NumberSetting
          id="popup-focus-wait"
          label={t('optionsFocusWait')}
          value={boundedNumber(settings.focusWaitMs, 0, 500, defaults.focusWaitMs)}
          min={0}
          max={500}
          unit="ms"
          onCommit={value => saveSetting('focusWaitMs', value)}
        />
        <button className="reset-settings" type="button" onClick={resetSettings}>{t('optionsResetButton')}</button>
      </details>

      <a className="advanced-settings" href="options.html" target="_blank" rel="noopener">
        {t('popupAdvancedSettings')} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
