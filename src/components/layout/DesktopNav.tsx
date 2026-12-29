"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { TopNav, TopNavHeading, TopNavItem, TopNavMenu } from "@astryxdesign/core/TopNav";
import { Button } from "@astryxdesign/core/Button";
import type { NavItem } from "@/types";

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <TopNav
      label="Primary"
      heading={
        <TopNavHeading
          headingHref="/"
          logoLabel="Auzil International, home"
          logo={
            <Image
              src="/images/brand/auzil-wordmark-trimmed.png"
              alt=""
              width={926}
              height={434}
              priority
              className="h-10 w-auto"
            />
          }
        />
      }
      endContent={<Button variant="primary" href="/request-a-quote" label="Request a Quote" />}
    >
      {items.map((item) =>
        item.children ? (
          <TopNavMenu
            key={item.href}
            label={item.label}
            items={item.children.map((child) => ({ title: child.label, description: child.description, href: child.href }))}
          />
        ) : (
          <TopNavItem key={item.href} href={item.href} label={item.label} isSelected={isActive(item.href)} />
        ),
      )}
    </TopNav>
  );
}
