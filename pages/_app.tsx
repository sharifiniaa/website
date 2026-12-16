import '@/assets/styles/css/css-reset.css';
import '@/assets/styles/css/bootstrap-grid.min.css';
import '@/assets/styles/css/main.css';
import '@/assets/styles/sass/styles.scss';
import '@fortawesome/fontawesome-svg-core/styles.css';
import {config} from '@fortawesome/fontawesome-svg-core';
import type {AppProps} from 'next/app';
import {Poppins} from 'next/font/google';
import Layout from '@/components/layout';

// The stylesheet is imported above, so icons are sized before hydration.
config.autoAddCss = false;

const poppins = Poppins({subsets: ['latin'], weight: ['400', '700']});

export default function MyApp({Component, pageProps}: AppProps) {
  return (
    <div className={poppins.className}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
