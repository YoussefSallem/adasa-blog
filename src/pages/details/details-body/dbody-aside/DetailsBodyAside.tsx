import BlogContent from './BlogContent';
import BrowseMore from './BrowseMore';
import DateTime from './DateTime';

type DetailsBodyAsideProps = {
  date: string;
  time: string;
  content: string;
};

export default function DetailsBodyAside({
  date,
  time,
  content,
}: DetailsBodyAsideProps) {
  return (
    <aside className="col-span-12 order-1 lg:col-span-3 lg:order-2 lg:sticky lg:top-24 self-start flex flex-col gap-4">
      <BlogContent content={content} />

      <DateTime date={date} time={time} />

      <BrowseMore />
    </aside>
  );
}
