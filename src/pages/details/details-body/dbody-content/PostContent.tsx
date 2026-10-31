import { faCamera } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type PostContentProps = {
  content: string;
};

export default function PostContent({ content }: PostContentProps) {
  const blocks = content.split('\n\n');

  return (
    <div className="text-neutral-300 leading-relaxed mb-6 text-lg">
      {blocks.map((block, index) => {
        // If the block starts with '## ', render it as a heading
        if (block.startsWith('## ')) {
          const headingText = block.replace('## ', '');

          return (
            <h2
              key={index}
              className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6 flex items-center gap-2.5 scroll-mt-24"
            >
              <span className="flex items-center justify-center w-10 h-10 bg-orange-500/10 rounded-xl border border-orange-500/30">
                <FontAwesomeIcon icon={faCamera} className="text-orange-500" />
              </span>

              {headingText}
            </h2>
          );
        }

        // Otherwise, render it as a paragraph
        return (
          <p key={index} className="leading-relaxed">
            {block}
          </p>
        );
      })}
    </div>
  );
}
