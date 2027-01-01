import { Navbar } from "@/components/ui/navbar"

export const NavbarWrapper = () => {
  const navItems = [
    { name: "Work", link: "/#work" },
    { name: "Experience", link: "/#experience" },
    { name: "Skills", link: "/#skills" },
    { name: "About", link: "/#about" },
    { name: "Contact", link: "/#contact" },
  ]

  return <Navbar navItems={navItems} />
}
