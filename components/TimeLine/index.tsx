import TimelineItem from './TimelineItem';
import {resume} from '@/mock';

const TimeLine = () => {
  return (
    <ul className="timeline">
      {resume.map(item => (
        <TimelineItem data={item} key={item.date} />
      ))}
      <style jsx>
        {`
          .timeline {
            padding-left: 100px;
          }
        `}
      </style>
    </ul>
  );
};

export default TimeLine;
