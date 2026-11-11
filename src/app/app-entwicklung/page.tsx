import type { Metadata } from "next";
import Link from "next/link";
import { appDevelopment } from "@/config/app-development";

export const metadata: Metadata = {
  title: "App-Entwicklung für Unternehmen | Michael Höger",
  description: appDevelopment.summary,
  alternates: { canonical: appDevelopment.href },
};

export default function AppDevelopmentPage() {
  return (
    <main id="main" className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-6 sm:pt-36">
      <Link href="/#leistungen" className="text-foreground underline underline-offset-4">
        Alle Leistungen
      </Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        App-Entwicklung für Unternehmen
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {appDevelopment.summary} Wir besprechen, wer Ihre App nutzt und was sie im
        Alltag leisten soll. Daraus entwickeln wir den passenden Funktionsumfang.
      </p>

      <section className="mt-12" aria-labelledby="app-examples">
        <h2 id="app-examples" className="text-2xl font-semibold text-foreground">
          Was kann Ihre App übernehmen?
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
          <li>Kunden mit einem eigenen Bereich für Inhalte und Angebote begleiten.</li>
          <li>Aufgaben oder Checklisten für Ihr Team an einem Ort zugänglich machen.</li>
          <li>Trainingspläne und Fortschritte in einer App zusammenführen.</li>
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="app-project">
        <h2 id="app-project" className="text-2xl font-semibold text-foreground">
          Mein eigenes App-Projekt
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Mit Kinevato entwickle ich eine Trainings-App. Ob für Ihr Vorhaben eine
          Smartphone-App oder eine Web-App sinnvoll ist, klären wir im Gespräch.
        </p>
      </section>

      <Link
        href="/#kontakt"
        className="mt-10 inline-flex min-h-12 items-center rounded-full bg-foreground px-6 py-3 font-semibold text-background"
      >
        App-Idee besprechen
      </Link>
    </main>
  );
}
