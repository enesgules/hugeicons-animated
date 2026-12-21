import { TextLink } from '@/app/_components/marketing-shell';

export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <span key={index}>{part}</span>;
        return (
          <TextLink key={index} href={match[2]}>
            {match[1]}
          </TextLink>
        );
      })}
    </>
  );
}
