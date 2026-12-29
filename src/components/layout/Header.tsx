import Link from "next/link";
import Image from "next/image";
import { HStack } from "@astryxdesign/core/HStack";
import { mainNav } from "@/data/navigation";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-ivory/95 backdrop-blur">
      <div className="hidden lg:block">
        <DesktopNav items={mainNav} />
      </div>
      <HStack justify="between" align="center" className="h-16 px-4 sm:px-6 lg:hidden">
        <Link href="/" aria-label="Auzil International, home">
          <Image
            src="/images/brand/auzil-wordmark-trimmed.png"
            alt=""
            width={926}
            height={434}
            priority
            className="h-9 w-auto"
          />
        </Link>
        <MobileNav items={mainNav} />
      </HStack>
    </header>
  );
}
