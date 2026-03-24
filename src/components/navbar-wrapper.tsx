import { Navbar } from "@/components/ui/navbar";
import { IconHome, IconBriefcase, IconUser, IconAddressBook, IconTools } from "@tabler/icons-react";

export const NavbarWrapper = () => {
  const navItems = [
    { name: "Home", link: "/#home", icon: <IconHome className="w-4 h-4" /> },
    { name: "Skills", link: "/#skills", icon: <IconTools className="w-4 h-4" /> },
    { name: "Work", link: "/#work", icon: <IconBriefcase className="w-4 h-4" /> },
    { name: "About", link: "/#about", icon: <IconUser className="w-4 h-4" /> },
    { name: "Contact", link: "/#contact", icon: <IconAddressBook className="w-4 h-4" /> },
  ];

  return <Navbar navItems={navItems} />;
};
