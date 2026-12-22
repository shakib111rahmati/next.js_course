import { signOut } from "@/auth";
import ROUTES from "@/constants/routes";

export default function Home(){
  return (
    <>
      <h1 className="h1-bold">Welcome to the world of Next.js</h1>
      <form
        className="px-10 pt-25"
        action={async () => {
          "use server";

          await signOut({ redirectTo: ROUTES.SIGN_IN });
        }}
      >
        <button type="submit">log out</button>
   
      </form>
    </>
  );
};
