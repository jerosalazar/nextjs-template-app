"use server";

import { clerkClient } from "@clerk/nextjs/server";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, SupportedLocale } from "./locale";

// --- Locale ---

export async function getUserLocale(userId: string): Promise<SupportedLocale> {
  try {
    const client = await clerkClient();
    const user = await client.users.getUser(userId);

    if (user?.publicMetadata?.locale) {
      const userLocale = user.publicMetadata.locale as string;
      if (SUPPORTED_LOCALES.includes(userLocale)) {
        return userLocale as SupportedLocale;
      }
    }
  } catch (error) {
    console.error("Error getting user locale from Clerk:", error);
  }

  return DEFAULT_LOCALE;
}

export async function setUserLocale(
  userId: string,
  locale: SupportedLocale,
): Promise<void> {
  const client = await clerkClient();
  await client.users.updateUser(userId, {
    publicMetadata: { locale },
  });
}
