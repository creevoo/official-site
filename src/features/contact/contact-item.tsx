type ContactItemProps = {
  href: string;
  children: React.ReactNode;
};

export function ContactItem({ href, children }: ContactItemProps) {
  return (
    <li className="flex">
      <a
        className="flex items-center gap-2 transition-all duration-300 hover:text-foreground/60"
        href={href}
        target="_blank"
      >
        <i className="fi fi-rr-circle-small" />
        {children}
      </a>
    </li>
  );
}
