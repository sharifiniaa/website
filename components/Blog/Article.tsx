import Image from 'next/image';
import Link from 'next/link';
import {FC} from 'react';
import {Article as ArticleData} from '@/mock';

type Props = {
  data: ArticleData;
};

const Article: FC<Props> = ({data}) => {
  return (
    <div className="article-holder  bg-color-gray mb-4">
      <Link href={`/blog/${data.id}`} className="article-top color-white ">
        <div className="article-top image-holder d-block ">
          <Image
            alt=""
            src={data.image}
            width={562}
            height={562}
            sizes="(max-width: 768px) 100vw, 47vw"
            className="image"
          />
        </div>
        <h2 className="article-top article-top-title text-7 color-blue font-weight-700 m-0 pt-3 pb-0 ">
          {data.title}
        </h2>
      </Link>
      <div className="article-bottom ">
        <p className="article-bottom description text-5 color-light-blue mb-3">
          {data.description.slice(0, 100)}...
        </p>
        <div className="article-bottom article-bottom-link w-100">
          <Link
            href={`/blog/${data.id}`}
            className="article-bottom article-bottom-link-title color-white pt-3 pb-3"
          >
            Continue reading..
          </Link>
        </div>
      </div>
      <style jsx>
        {`
          .article-holder {
            padding: 36px;
            width: 47%;
          }
          .article-holder:nth-child(2) {
            margin-left: 3%;
          }
          .article-holder :global(.article-top) {
            transition: color 250ms linear;
            text-decoration: none;
          }
          .image-holder {
            max-height: 500px;
            overflow: hidden;
          }
          .image-holder :global(.image) {
            width: 100%;
            height: auto;
            transition: transform 0.5s ease;
          }
          .image-holder :global(.image:hover) {
            transform: scale(1.05);
          }

          .article-top-title {
            line-height: 2rem;
          }
          .description {
            line-height: 30px;
          }
          .article-bottom-link :global(.article-bottom-link-title) {
            transition: color 250ms linear;
            text-decoration: none;
            margin: 0 auto;
            width: 100%;
            display: inline-block;
            text-align: center;
          }
          .article-bottom-link :global(.article-bottom-link-title:hover) {
            color: #0582ca;
          }
          @media (max-width: 768px) {
            .article-holder {
              width: 100%;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Article;
