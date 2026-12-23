// "use client";
// import { sidebarLinks } from "@/constants";
// import Image from "next/image";
// import Link from "next/link";
// import cn from "@/lib/utils"
// import { usePathname } from "next/navigation";
// import React from "react";

// function NavLinks({isMobileNav = false}:{isMobilenav?:boolean}) {
//   const pathname = usePathname();
//   return (
//     {sidebarLinks.map((item)=>{
//       const isActive=(pathname.includes(item.route) && item.route.length > 1) || pathname ===item.route;
//       const LinkComponent =(
//         <Link href={item.route} key={item.lable} className={cn(isActive ? `primary-gradiant rounded-lg text-light-900` :`text-dark-300_light900`"flex items-center justify-start gap-4 bg-transparent p-4")}>
//           <Image src={item.imgURl} alt={item.lable} width={20} height={20}/>
//           <p>{item.lable}</p>
//         </Link>
//       )
//       return LinkComponent;
//     })}
//   )
// }

// export default NavLinks;

"use client";

import { sidebarLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import React from "react";

function NavLinks({ isMobileNav = false }: { isMobileNav?: boolean }) {
  const pathname = usePathname();

  return (
    <>
      {sidebarLinks.map((item) => {
        const isActive =
          (pathname.includes(item.route) && item.route.length > 1) ||
          pathname === item.route;

        const LinkComponent = (
          <Link
            href={item.route}
            key={item.lable}
            className={cn(
              isActive
                ? "primary-gradient rounded-lg text-light-900"
                : "text-dark300_light900",
              "flex items-center justify-start gap-4 bg-transparent p-4",
            )}
          >
            <Image
              src={item.imgURL}
              alt={item.lable}
              width={20}
              height={20}
              className={cn({ "invert-colors": !isActive })}
            />
            <p
              className={cn(
                isActive ? "base-bold" : "base-medium",
                !isMobileNav && "max-lg:hidden",
              )}
            >
              {item.lable}
            </p>
          </Link>
        );

        return LinkComponent;
      })}
    </>
  );
}

export default NavLinks;
