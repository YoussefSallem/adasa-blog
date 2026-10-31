import { faCalendar, faClock } from '@fortawesome/free-solid-svg-icons';
import DateTimeBox from '../../../../components/boxes/DateTimeBox';

type DateTimeProps = {
  time: string;
  date: string;
};

export default function DateTime({ time, date }: DateTimeProps) {
  return (
    <div className="p-3.5 bg-background-secondary rounded-2xl border border-border-primary flex items-center gap-2">
      <DateTimeBox icon={faClock} text={time} isTime={true} />

      <DateTimeBox icon={faCalendar} text={date} isTime={false} />
    </div>
  );
}
