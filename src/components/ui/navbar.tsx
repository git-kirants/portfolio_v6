import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - lastScrollY;

      if (current < 50) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
      setLastScrollY(current);
    }
  });

  return (
    <motion.nav
      initial={{
        y: -100,
        opacity: 0,
      }}
      animate={{
        y: visible ? 0 : -100,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        duration: 0.2,
      }}
      className={cn(
        "fixed top-4 inset-x-0 max-w-fit mx-auto z-50",
        "flex items-center justify-center space-x-6 px-6 py-2.5 sm:space-x-4 sm:px-8 sm:py-3",
        "bg-background/80 backdrop-blur-md border border-border rounded-full",
        className
      )}
    >
      {navItems.map((navItem, idx) => (
        <a
          key={`link-${idx}`}
          href={navItem.link}
          className={cn(
            "relative flex items-center space-x-1 text-sm font-medium transition-colors",
            "text-muted-foreground hover:text-foreground p-1"
          )}
        >
          <span className="block sm:hidden transform scale-125">{navItem.icon}</span>
          <span className="hidden sm:block">{navItem.name}</span>
        </a>
      ))}
    </motion.nav>
  );
};