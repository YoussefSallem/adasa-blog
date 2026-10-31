import type { Author } from '../../../../data';
import AuthorBox from './AuthorBox';
import PostContent from './PostContent';
import ShareBox from './ShareBox';
import TagsBox from './TagsBox';

type DBCProps = {
  excerpt: string;
  tags: string[];
  author: Author;
  content: string;
};

export default function DetailsBodyContent({
  excerpt,
  tags,
  author,
  content,
}: DBCProps) {
  return (
    <div className="col-span-12 order-2 lg:col-span-9 lg:order-1 w-full flex flex-col gap-5">
      <div className="p-6 bg-linear-to-r from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 mb-10">
        <p className="text-lg text-neutral-200 leading-relaxed italic">
          {`"${excerpt}"`}
        </p>
      </div>

      <PostContent content={content} />

      <div className="flex flex-col gap-5">
        <TagsBox tags={tags} />

        <ShareBox />

        <AuthorBox author={author} />
      </div>
    </div>
  );
}
