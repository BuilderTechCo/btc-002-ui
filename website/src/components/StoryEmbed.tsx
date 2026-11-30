import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import React from 'react';

interface Props {
  storyId: string;
  title?: string;
}

export default function StoryEmbed({
  storyId,
  title = 'Demostración',
}: Props): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  const base =
    (siteConfig.customFields.storybookUrl as string) ?? 'http://127.0.0.1:6006';
  const src = `${base.replace(/\/$/, '')}/iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story`;

  return (
    <div className='story-embed'>
      <iframe
        src={src}
        title={title}
        loading='lazy'
        style={{
          width: '100%',
          height: 520,
          border: '1px solid var(--btc-border-subtle)',
          borderRadius: 'var(--btc-radius-md)',
        }}
      />
      <p style={{ fontSize: '0.85rem', color: 'var(--btc-text-secondary)' }}>
        Si el frame está vacío, inicia Storybook con <code>pnpm storybook</code>{' '}
        o configura <code>STORYBOOK_URL</code> antes de compilar el sitio.
      </p>
    </div>
  );
}
