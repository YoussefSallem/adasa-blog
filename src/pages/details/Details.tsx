import { useParams } from 'react-router-dom';
import { posts } from '../../data';
import DetailsHero from './details-hero/DetailsHero';
import DetailsBody from './details-body/DetailsBody';
import DetailsFooter from './details-footer/DetailsFooter';

export default function Details() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="app-container py-20 text-center">Post not found!</div>
    );
  }

  return (
    <article className="pb-16">
      <DetailsHero post={post} />
      <DetailsBody post={post} />
      <DetailsFooter currentId={post.id} />
    </article>
  );
}
