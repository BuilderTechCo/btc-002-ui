import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className='hero'>
        <div className='container' style={{ padding: '4rem 0' }}>
          <h1 className='hero__title'>{siteConfig.title}</h1>
          <p className='hero__subtitle'>{siteConfig.tagline}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              className='button button--primary button--lg'
              to='/docs/introduccion'
            >
              Leer la documentación
            </Link>
            <Link
              className='button button--secondary button--lg'
              to='/docs/componentes/'
            >
              Explorar componentes
            </Link>
            <Link
              className='button button--outline button--lg'
              to='/docs/demos-storybook'
            >
              Ver demos
            </Link>
          </div>
        </div>
      </main>
      <section className='container' style={{ padding: '3rem 0 5rem' }}>
        <h2>Una sola fuente de verdad</h2>
        <p>
          El paquete React <code>@buildertechco/ui</code> define la API real.
          Storybook muestra las demostraciones interactivas y este sitio
          documenta fundamentos, tokens, patrones y accesibilidad.
        </p>
      </section>
    </Layout>
  );
}
