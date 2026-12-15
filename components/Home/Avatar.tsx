import Image from 'next/image';

const Avatar = () => {
  return (
    <div className="avatar">
      <Image
        src="/me.png"
        alt="Hossein Sharifinia"
        fill
        sizes="120px"
        style={{objectFit: 'cover', objectPosition: 'top'}}
      />
      <style jsx>
        {`
          .avatar {
            position: fixed;
            top: 7rem;
            right: 1rem;
            width: 120px;
            height: 120px;
            box-sizing: border-box;
            border: 5px white solid;
            border-radius: 50%;
            overflow: hidden;
            margin-left: 20px;
            z-index: 3;
            box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.6);
            transform: translatey(0px);
            animation: float 6s ease-in-out infinite;
          }
          @media (min-width: 768px) {
            .avatar {
              display: none;
            }
          }
          @media (max-width: 359.98px) {
            .avatar {
              width: 80px;
              height: 80px;
            }
          }
          @keyframes float {
            0% {
              box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.6);
              transform: translatey(0px);
            }
            50% {
              box-shadow: 0 25px 15px 0 rgba(0, 0, 0, 0.2);
              transform: translatey(-20px);
            }
            100% {
              box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.6);
              transform: translatey(0px);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Avatar;
