import { Logo } from "./logo";
import { Button } from "./ui/button";

type NavItemProps = {
  href: string;
  children: React.ReactNode;
};

function Brand() {
  return (
    <a
      className="hover:-translate-x-1 flex items-center text-sm transition-all duration-300"
      href={"/"}
    >
      <Logo height={40} width={40} />
      <span className="font-medium">Creevoo</span>
    </a>
  );
}

function NavItem({ children, href }: NavItemProps) {
  return (
    <li className="flex items-center text-sm">
      <a
        className="hover:-translate-y-1 flex items-center gap-2 text-foreground/60 transition-all duration-300 hover:text-foreground"
        href={href}
      >
        {children}
      </a>
    </li>
  );
}

function Navigation() {
  return (
    <nav className="tablet:flex hidden">
      <ul className="flex items-center gap-6">
        <NavItem href={"/"}>Templates</NavItem>
        <NavItem href={"/"}>Components</NavItem>
        <NavItem href={"/"}>Resources</NavItem>
        <NavItem href={"/"}>Pricing</NavItem>
        <NavItem href={"/about"}>About</NavItem>
      </ul>
    </nav>
  );
}

function Actions() {
  return (
    <div className="flex items-center gap-3">
      <Button variant={"secondary"}>
        <i className="fi fi-br-bolt" />
        Unlock full access
      </Button>
    </div>
  );
}

export function Header() {
  return (
    <header className="flex h-24 items-center justify-between gap-10 px-5 tablet:px-12">
      <Brand />
      <Navigation />
      <Actions />
    </header>
  );
}
