import { useId, useState } from 'react';
import { DesktopWindow } from './DesktopWindow';
import { ShellIcon } from './DesktopIcons';

const searchProviders = {
  web: { action: 'https://www.google.com/search', query: 'q' },
  youtube: { action: 'https://www.youtube.com/results', query: 'search_query' },
};

export function BrowserView(props) {
  const [provider, setProvider] = useState('web');
  const searchId = useId();
  const providerId = useId();
  const { action, query } = searchProviders[provider];

  return (
    <DesktopWindow {...props} compact>
      <div className="desktop-app-content">
        <h2>Search</h2>
        <form className="desktop-browser-form" action={action} method="get" target="_blank" rel="noopener noreferrer">
          <label className="desktop-form-choice" htmlFor={providerId}>
            Search in
            <select id={providerId} value={provider} onChange={event => setProvider(event.target.value)}>
              <option value="web">Web</option>
              <option value="youtube">YouTube</option>
            </select>
          </label>
          <label className="desktop-form-query" htmlFor={searchId}>
            Search terms
            <input id={searchId} name={query} type="search" required placeholder="Type your search" />
          </label>
          <button type="submit" className="desktop-search-button"><ShellIcon name="search" /> Search</button>
        </form>
        <p className="desktop-app-note">Results open in a new browser tab.</p>
      </div>
    </DesktopWindow>
  );
}

export function CreditsView(props) {
  return (
    <DesktopWindow {...props} compact>
      <div className="desktop-app-content">
        <h2>Between Deadlines</h2>
        <dl className="desktop-credit-list">
          <div><dt>Portfolio</dt><dd>Michael Rey Belga</dd></div>
          <div>
            <dt>Inspiration</dt>
            <dd>
              <a href="https://henryheffernan.com/" target="_blank" rel="noreferrer">Henry Heffernan’s 3D portfolio</a>
            </dd>
          </div>
          <div><dt>Wallpaper</dt><dd>Original forest artwork generated for MiniOS</dd></div>
          <div><dt>Desktop audio</dt><dd>Synthesized mouse clicks</dd></div>
        </dl>
      </div>
    </DesktopWindow>
  );
}
