import React, { useRef } from 'react';
import { defaults } from './settings';

const variables = ['{siteShort}', '{site}', '{name}', '{date}', '{time}', '{ext}'];
const t = key => chrome.i18n.getMessage(key);

export default function FilenamePattern({ value, onChange }) {
  const field = useRef(null);

  function insertVariable(variable) {
    const input = field.current;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    onChange(input.value.slice(0, start) + variable + input.value.slice(end));
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + variable.length, start + variable.length);
    });
  }

  return (
    <>
      <label className="input-row">
        <span className="label-text">{t('optionsFilenamePattern')}</span>
        <input
          ref={field}
          type="text"
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder={defaults.filenamePattern}
          className="input-lg"
        />
      </label>
      <div className="pattern-chips">
        {variables.map(variable => (
          <button type="button" key={variable} onClick={() => insertVariable(variable)}>+{variable}</button>
        ))}
      </div>
      <p className="hint">{t('optionsPatternHint')}</p>
    </>
  );
}
