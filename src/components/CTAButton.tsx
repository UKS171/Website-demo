import Link from "next/link";

interface Props {
  text: string;
  link: string;
}

export default function CTAButton({ text, link }: Props) {
  return (
    <Link
      href={link}
      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
    >
      {text}
    </Link>
  );
}
