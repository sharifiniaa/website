import type {GetStaticPaths, GetStaticProps} from 'next';
import Post from '@/components/Blog/Post';
import Meta from '@/components/Meta';
import {Article, blog} from '@/mock';

type Props = {
  post: Article;
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: blog.map(({id}) => ({params: {id: String(id)}})),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({params}) => {
  const post = blog.find(({id}) => String(id) === params?.id);

  return post ? {props: {post}} : {notFound: true};
};

export default function BlogPost({post}: Props) {
  return (
    <div className="blog-post">
      <Meta title={post.title} description={post.description.slice(0, 155)} />
      <Post data={post} />
      <style jsx>
        {`
          .blog-post {
            padding-left: 5%;
            padding-right: 5%;
          }
        `}
      </style>
    </div>
  );
}
