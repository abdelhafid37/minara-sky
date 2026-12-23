import {
  PortableText,
  type PortableTextComponents,
  type PortableTextProps,
} from "@portabletext/react";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-4 text-lg first:mt-0">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 text-3xl font-semibold first:mt-0">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 text-2xl font-semibold first:mt-0">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg">{children}</ul>
    ),
  },
};

function RichText({ value }: { value: PortableTextProps["value"] }) {
  return <PortableText value={value} components={components} />;
}

export default RichText;
