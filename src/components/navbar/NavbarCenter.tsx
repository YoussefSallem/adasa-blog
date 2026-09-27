import RubberSegment from './RubberSegment';

interface NavbarCenterProps {
  items: string[];
  onNavChange: (_: string, index: number) => void;
  activeIndex: number;
}

export default function NavbarCenter({
  items,
  onNavChange,
  activeIndex,
}: NavbarCenterProps) {
  return (
    <div className="navbar-center hidden  sm:block">
      <RubberSegment
        items={items}
        value={items[activeIndex]}
        defaultValue={items[0]}
        onChange={onNavChange}
        trackColor="#161616"
        thumbColor="#f74e00"
        textColor="#a3a3a3"
        activeTextColor="#fafafa"
        size="lg"
        radius={24}
        inset={6}
        equalSlots
        stretch={100}
        squash={3}
        speed={1}
        glide={70}
        draggable={false}
        className="border border-border-primary"
      />
    </div>
  );
}
