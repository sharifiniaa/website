import Meta from '@/components/Meta';
import ProjectsPage from '@/containers/ContentSection/ProjectsPage';

export default function Portfolio() {
  return (
    <>
      <Meta
        title="Projects"
        description="Websites, web apps and open source tools built by Hossein Sharifinia with React, Next.js and TypeScript."
      />
      <ProjectsPage />
    </>
  );
}
