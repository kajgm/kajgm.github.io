import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy - homelab-backup",
};

// Linked from the homelab-backup Google OAuth consent screen, which needs a privacy policy URL.
export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 space-y-4 leading-relaxed">
      <h1 className="text-2xl font-bold">homelab-backup privacy policy</h1>
      <p>
        homelab-backup is a personal backup tool used only by its owner, Kaj
        Grant-Mathiasen. It is not offered to anyone else.
      </p>
      <p>
        It uses the Google Drive <code>drive.file</code> scope, so it can access
        only the files it creates in the owner&apos;s Google Drive. It uses that
        access only to store and read the owner&apos;s encrypted backups.
      </p>
      <p>
        It collects no data from anyone else, and shares nothing with third
        parties.
      </p>
      <p>
        <Link className="underline" href="/">
          kajgm.github.io
        </Link>
      </p>
    </main>
  );
}
