import {
  Database,
  Gamepad2,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";
import SkillIcon from "./SkillIcon";

type SkillItem = {
  icon: string;
  label: string;
};

type SkillGroup = {
  title: string;
  headerIcon: "mobile" | "web" | "game" | "cloud" | "ai";
  items: SkillItem[];
};

const headerIcons = {
  mobile: Smartphone,
  web: Monitor,
  game: Gamepad2,
  cloud: Database,
  ai: Sparkles,
} as const;

const skillGroups: SkillGroup[] = [
  {
    title: "Mobile & App",
    headerIcon: "mobile",
    items: [
      { icon: "flutter", label: "Flutter" },
      { icon: "dart", label: "Dart" },
    ],
  },
  {
    title: "Web & CMS",
    headerIcon: "web",
    items: [
      { icon: "html", label: "HTML5" },
      { icon: "css", label: "CSS3" },
      { icon: "js", label: "JavaScript" },
      { icon: "react", label: "React" },
      { icon: "wp", label: "WordPress" },
    ],
  },
  {
    title: "Game",
    headerIcon: "game",
    items: [{ icon: "cocos", label: "Cocos Creator" }],
  },
  {
    title: "Backend & Cloud",
    headerIcon: "cloud",
    items: [
      { icon: "php", label: "PHP" },
      { icon: "firebase", label: "Firebase" },
    ],
  },
  {
    title: "AI Workflow",
    headerIcon: "ai",
    items: [
      { icon: "ai", label: "ChatGPT / Claude" },
      { icon: "cursor", label: "Cursor" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#fef5f2] pb-16 pt-4 md:pb-24 md:pt-6">
      {/* Desktop ~85% screen; shared space / padding / icon size */}
      <div className="mx-auto w-[90%] max-w-[1400px] md:w-[85%]">
        <div className="mb-8 md:mb-10">
          <h2 className="font-display text-3xl font-semibold text-[#3d2b22] md:text-[2.4rem]">
            <span className="text-[#9a7b5a]">/</span> Skills &amp; Tech Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#8a7466] md:text-[15px]">
            Tools I use daily to design, build and ship products.
          </p>
        </div>

        <div className="mx-auto flex w-fit max-w-full flex-wrap items-stretch justify-start gap-4 md:gap-5">
          {skillGroups.map((group, i) => {
            const HeaderIcon = headerIcons[group.headerIcon];

            return (
              <article
                key={group.title}
                className="animate-fade-up flex w-fit max-w-full flex-col rounded-[1.5rem] bg-[#fff9f5] p-5 shadow-[0_12px_36px_rgba(80,52,36,0.1)]"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="flex items-center gap-2 whitespace-nowrap text-[#8d6b56]">
                  <HeaderIcon
                    size={15}
                    strokeWidth={1.9}
                    className="shrink-0"
                  />
                  <h3 className="text-[13px] font-semibold tracking-wide">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-nowrap items-start gap-4">
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex w-14 shrink-0 flex-col items-center gap-2 text-center"
                    >
                      <SkillIcon name={item.icon} className="h-11 w-11" />
                      <span className="w-full whitespace-nowrap text-[11px] font-medium leading-tight text-[#3d2b22]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
