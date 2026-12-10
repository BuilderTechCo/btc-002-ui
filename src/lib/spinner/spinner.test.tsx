import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Spinner } from './spinner';

describe('lib/spinner', () => {
  test('por defecto es decorativo, md (18px) y con animate-spin', () => {
    const html = renderToStaticMarkup(<Spinner />);
    expect(html).toContain('animate-spin');
    expect(html).toContain('width="18"');
    expect(html).toContain('height="18"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('viewBox="0 0 24 24"');
  });

  test.each([
    ['xs', 14],
    ['sm', 16],
    ['md', 18],
    ['lg', 20],
    ['xl', 24],
  ] as const)('size=%s → %spx', (size, px) => {
    const html = renderToStaticMarkup(<Spinner size={size} />);
    expect(html).toContain(`width="${px}"`);
    expect(html).toContain(`height="${px}"`);
  });

  test('size numérico se usa tal cual en píxeles', () => {
    const html = renderToStaticMarkup(<Spinner size={48} />);
    expect(html).toContain('width="48"');
    expect(html).toContain('height="48"');
  });

  test('con aria-label deja de ser decorativo y expone role img', () => {
    const html = renderToStaticMarkup(<Spinner aria-label='Cargando' />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Cargando"');
    expect(html).not.toContain('aria-hidden');
  });

  test('color aplica style y className se combina con animate-spin', () => {
    const html = renderToStaticMarkup(
      <Spinner color='var(--btc-brand)' className='text-btc-brand' />,
    );
    expect(html).toContain('color:var(--btc-brand)');
    expect(html).toContain('animate-spin');
    expect(html).toContain('text-btc-brand');
  });

  test('conserva los dos trazos del spinner histórico (Button/Select)', () => {
    const html = renderToStaticMarkup(<Spinner />);
    expect(html).toContain('opacity-25');
    expect(html).toContain('opacity-75');
    expect(html).toContain('M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z');
  });
});
