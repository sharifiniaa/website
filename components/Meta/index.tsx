import Head from 'next/head';
import {FC} from 'react';

const SITE_NAME = 'Hossein Sharifinia';

type Props = {
  title: string;
  description: string;
};

const Meta: FC<Props> = ({title, description}) => {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
    </Head>
  );
};

export default Meta;
