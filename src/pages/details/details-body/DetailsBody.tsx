import type { Post } from '../../../data';
import DetailsBodyAside from './dbody-aside/DetailsBodyAside';
import DetailsBodyContent from './dbody-content/DetailsBodyContent';

type DetailsBodyProps = {
  post: Post;
};

export default function DetailsBody({ post }: DetailsBodyProps) {
  return (
    <section className="relative py-8">
      <div className="app-container grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-8">
        <DetailsBodyAside
          date={post.date}
          time={post.readTime}
          content={post.content}
        />

        <DetailsBodyContent
          excerpt={post.excerpt}
          tags={post.tags}
          author={post.author}
          content={post.content}
        />
      </div>
    </section>
  );
}
