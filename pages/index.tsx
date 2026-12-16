import Meta from '@/components/Meta';
import HomePage from '@/containers/ContentSection/HomePage';

export default function Home() {
  return (
    <>
      <Meta
        title="Software Engineer"
        description="Portfolio of Hossein Sharifinia, a software engineer building interfaces and applications with React, Next.js and TypeScript."
      />
      <HomePage />
    </>
  );
}
