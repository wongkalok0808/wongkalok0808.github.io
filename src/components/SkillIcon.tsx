const iconSrc: Record<string, string> = {
  flutter: "/images/icon/flutter.png",
  dart: "/images/icon/dart.png",
  html: "/images/icon/html5.png",
  css: "/images/icon/css3.png",
  js: "/images/icon/javascript.png",
  react: "/images/icon/react.png",
  wp: "/images/icon/wordpress.png",
  cocos: "/images/icon/cocos.png",
  firebase: "/images/icon/firebase.png",
  php: "/images/icon/php.png",
  cursor: "/images/icon/cursor.png",
  ai: "/images/icon/chatgpt.png",
  chatgpt: "/images/icon/chatgpt.png",
};

type Props = { name: string; className?: string };

export default function SkillIcon({ name, className = "h-8 w-8" }: Props) {
  const src = iconSrc[name];

  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`${className} shrink-0 object-contain`}
        aria-hidden
      />
    );
  }

  return <div className={`${className} shrink-0 rounded-lg bg-sand`} />;
}
