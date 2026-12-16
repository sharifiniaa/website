import Image from 'next/image';

const HomeLeft = () => {
  return (
    <div className="home-left">
      {/* Lazy on purpose: browsers skip the download while this is hidden. */}
      <Image
        src="/me.png"
        alt="Hossein Sharifinia"
        fill
        sizes="50vw"
        style={{objectFit: 'cover'}}
      />
      <style jsx>
        {`
          .home-left {
            position: relative;
            flex: 1 0 0;
            height: 100%;
          }
          @media (max-width: 767.98px) {
            .home-left {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
};

export default HomeLeft;
