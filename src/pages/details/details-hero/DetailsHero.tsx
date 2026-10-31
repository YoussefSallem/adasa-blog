import type { Post } from '../../../data';
import Breadcrumb from './Breadcrumb';
import DetailsHeroBody from './DetailsHeroBody';

type DetailsHeroProps = {
  post: Post;
};

export default function DetailsHero({ post }: DetailsHeroProps) {
  return (
    <div className="hero relative">
      <figure className="hero-overlay w-full h-[70vh]">
        <img src={post.image} alt="" className="w-full h-full object-cover" />
      </figure>

      {/* BreadCrumb */}
      <Breadcrumb category={post.category} />

      {/* Content */}
      <DetailsHeroBody
        category={post.category}
        date={post.date}
        readTime={post.readTime}
        author={post.author}
        title={post.title}
      />

      <div className="absolute inset-0 z-10 bg-linear-to-t from-background-primary via-background-primary/50 to-transparent"></div>
    </div>
  );
}
