// import React from "react";
// import Image from "next/image";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import Link from "next/link";
// import ROUTES from "@/constants/routes";
// import NavLinks from "/NavLinks"

// function MobileNavigation() {
//   return (import React from "react";
// import Image from "next/image";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import Link from "next/link";
// import ROUTES from "@/constants/routes";
// import NavLinks from "/NavLinks"

// function MobileNavigation() {
//   return (
//     <Sheet>
//       <SheetTrigger>
//         <Image
//           src="/icons/hambergerMenu.svg"
//           alt="menu"
//           width={36}
//           height={36}
//           className="invert-colors sm:hidden"
//         />
//       </SheetTrigger>
//       <SheetContent
//         side="left"
//         className="background-light900_dark200 border-none"
//       >
//         <Link href="/" className="flex items-center gap-1">
//           <Image src="/images/logo.svg" alt="logo" width={23} height={23} />
//           <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 ">
//             Dev<span className="text-primary-500">Flow</span>
//           </p>
//         </Link>
//         <div className="no-scrollbar flex h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto">
//           <SheetClose asChild>
//             <section className=" flex h-full flex-col gap-6 pt-16">
//               <NavLinks/>
//             </section>
//           </SheetClose>

//           <div className="flex flex-col gap-3 ">
//             <SheetClose asChild>
//               <Link href={ROUTES.SIGN_IN}>
//                 <button className="small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
//                   <span className="primary-text-gradient ">LogIn</span>
//                 </button>
//               </Link>
//             </SheetClose>
//             <SheetClose asChild>
//               <Link href={ROUTES.SIGN_UP}>
//                 <button className="small-medium light-border-2 btn-tertiary text-dark-400_light900  min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
//                   <span className="primary-text-gradient ">Sign Up</span>
//                 </button>
//               </Link>

//             </SheetClose>
//           </div>
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// }

// export default MobileNavigation;

//     <Sheet>
//       <SheetTrigger>
//         <Image
//           src="/icons/hambergerMenu.svg"
//           alt="menu"
//           width={36}
//           height={36}
//           className="invert-colors sm:hidden"
//         />
//       </SheetTrigger>
//       <SheetContent
//         side="left"
//         className="background-light900_dark200 border-none"
//       >
//         <Link href="/" className="flex items-center gap-1">
//           <Image src="/images/logo.svg" alt="logo" width={23} height={23} />
//           <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 ">
//             Dev<span className="text-primary-500">Flow</span>
//           </p>
//         </Link>
//         <div className="no-scrollbar flex h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto">
//           <SheetClose asChild>
//             <section className=" flex h-full flex-col gap-6 pt-16">
//               <NavLinks/>
//             </section>
//           </SheetClose>

//           <div className="flex flex-col gap-3 ">
//             <SheetClose asChild>
//               <Link href={ROUTES.SIGN_IN}>
//                 <button className="small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
//                   <span className="primary-text-gradient ">LogIn</span>
//                 </button>
//               </Link>
//             </SheetClose>
//             <SheetClose asChild>
//               <Link href={ROUTES.SIGN_UP}>
//                 <button className="small-medium light-border-2 btn-tertiary text-dark-400_light900  min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
//                   <span className="primary-text-gradient ">Sign Up</span>
//                 </button>
//               </Link>

//             </SheetClose>
//           </div>
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// }

// export default MobileNavigation;
import React from "react";
import Image from "next/image";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import ROUTES from "@/constants/routes";
import NavLinks from "./NavLinks"; // Use relative path or @/ alias

function MobileNavigation() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Image
          src="/icons/hambergerMenu.svg"
          alt="menu"
          width={36}
          height={36}
          className="invert-colors sm:hidden"
        />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="background-light900_dark200 border-none"
      >
        <SheetTitle className="hidden">Navigation</SheetTitle>
        <Link href="/" className="flex items-center gap-1">
          <Image src="/images/logo.svg" alt="logo" width={23} height={23} />
          <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900">
            Dev<span className="text-primary-500">Flow</span>
          </p>
        </Link>
        <div className="no-scrollbar flex h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto">
          <SheetClose asChild>
            <section className="flex h-full flex-col gap-6 pt-16">
              <NavLinks isMobileNav />
            </section>
          </SheetClose>

          <div className="flex flex-col gap-3">
            <SheetClose asChild>
              <Link href={ROUTES.SIGN_IN}>
                <button className="small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
                  <span className="primary-text-gradient">Log In</span>
                </button>
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href={ROUTES.SIGN_UP}>
                <button
                  className="
small-medium light-border-2 btn-tertiary text-dark-400_light900 min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none"
                >
                  <span className="primary-text-gradient">Sign Up</span>
                </button>
              </Link>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNavigation;
