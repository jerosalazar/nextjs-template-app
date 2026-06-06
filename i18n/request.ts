import { getUserLocale } from "@/lib/clerk";
import { DEFAULT_LOCALE } from "@/lib/locale";
import { auth } from "@clerk/nextjs/server";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const { userId } = await auth();

  const locale = userId ? await getUserLocale(userId) : DEFAULT_LOCALE;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
