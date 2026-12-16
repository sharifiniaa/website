import {blog} from '@/mock';
import Article from './Article';

const BlogWrapper = () => {
  return (
    <div className="blog-wrapper d-flex align-items-center justify-content-between">
      {blog.map(item => (
        <Article data={item} key={item.id} />
      ))}
      <style jsx>
        {`
          @media (max-width: 768px) {
            .blog-wrapper {
              flex-direction: column;
            }
          }
        `}
      </style>
    </div>
  );
};

export default BlogWrapper;
