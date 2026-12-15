import Meta from '@/components/Meta';
import BlogPage from '@/containers/ContentSection/BlogPage';

export default function Blog() {
  return (
    <>
      <Meta
        title="Blog"
        description="Articles by Hossein Sharifinia on web development."
      />
      <BlogPage />
    </>
  );
}
