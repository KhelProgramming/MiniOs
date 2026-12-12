import { DesktopWindow } from './DesktopWindow';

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
