import { useSound } from '../sound/SoundProvider';
import { Icon } from './Icons';

/**
 * Accessible sound on/off control. Sound is off by default; this button is
 * the only way to enable it. Used in the desktop navbar (icon only) and in
 * the mobile gear menu (icon + text).
 */
export function SoundToggle({ className = '', showText = false }) {
  const { enabled, toggle } = useSound();
  const labelProps = showText ? {} : { 'aria-label': 'Sound effects' };

  return (
    <button
      type="button"
      className={`sound-toggle${enabled ? ' is-on' : ''}${showText ? ' sound-toggle--pill' : ''} ${className}`.trim()}
      onClick={toggle}
      aria-pressed={enabled}
      title={enabled ? 'Sound effects on' : 'Sound effects off'}
      {...labelProps}
    >
      <Icon name={enabled ? 'soundOn' : 'soundOff'} size={18} />
      {showText && (
        <span className="sound-toggle__text">Sound {enabled ? 'on' : 'off'}</span>
      )}
    </button>
  );
}
