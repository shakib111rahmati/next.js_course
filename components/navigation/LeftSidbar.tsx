import React from "react";
import NavLinks from "./navbar/NavLinks";
import Link from "next/link";
import ROUTES from "@/constants/routes";
import Image from "next/image";

function LeftSidbar() {
  return (
    <section className="custome-scrollbar  background-light900_dark200 light-border sticky left-0  top-0 h-screen flex flex-col justify-between overflow-y-auto border-r p-6 pt-36 shadow-light-300 dark:shadow-none max-sm:hidden lg:w-[266px]">
      <div className="flex flex-1 flex-col gap-6">
        <NavLinks />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <button className="small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
          <Link href={ROUTES.SIGN_IN}>
            <Image
              src="/icons/user.svg"
              alt="account"
              width={20}
              height={20}
              className="invert-colors lg:hidden"
            />

            <span className="primary-text-gradient max-lg:hidden">Log In</span>
          </Link>
        </button>

        <button className="small-medium light-border-2 btn-tertiary text-dark-400_light900 min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none">
          <Link href={ROUTES.SIGN_UP}>
            <Image
              src="/icons/signup.svg"
              alt="account"
              width={20}
              height={20}
              className="invert-colors lg:hidden"
            />
            <span className="max-lg:hidden">Sign Up</span>
          </Link>
        </button>
      </div>
    </section>
  );
}

export default LeftSidbar;
