import HomeRight from '@/components/Home/HomeRight';
import HomeLeft from '@/components/Home/HomeLeft';
import Avatar from '@/components/Home/Avatar';

const Introduce = () => {
  return (
    <div id="home" className="home-section">
      <HomeRight />
      <HomeLeft />
      <Avatar />
      <style jsx>
        {`
          .home-section {
            height: 100vh;
            display: flex;
            align-items: center;
            line-height: 6rem;
            background-color: #024a80;
          }
          @media (max-width: 767.98px) {
            .home-section {
              height: 140vh;
            }
          }
          @media (max-width: 359.98px) {
            .home-section {
              height: 90vh;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Introduce;
