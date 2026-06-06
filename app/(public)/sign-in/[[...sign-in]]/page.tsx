import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <section className="flex items-center justify-center min-h-[60vh] bg-white dark:bg-black">
      <SignIn />
    </section>
  );
}
