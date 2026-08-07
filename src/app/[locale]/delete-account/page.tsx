"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowLeft, Trash2, Mail, AlertTriangle, Database } from "lucide-react";

/**
 * Eliminación de cuenta de la app móvil Alfombra2 (com.alfombrados.erp).
 *
 * Google Play exige, para apps que crean cuentas, DOS rutas: la opción dentro
 * de la app (Configuración → Cuenta → Eliminar cuenta) y este enlace web,
 * accesible sin instalar la app. Los pasos descritos aquí deben coincidir
 * literalmente con la UI, porque el revisor los sigue al pie de la letra.
 */
const MAILTO =
  "mailto:alfombrados2023@gmail.com" +
  "?subject=" + encodeURIComponent("Solicitud de eliminación de cuenta - Alfombra2") +
  "&body=" + encodeURIComponent(
    "Hola,\n\nSolicito la eliminación de mi cuenta de Alfombra2 y de todos los datos asociados.\n\n" +
    "Correo registrado: \nNombre del negocio: \n\nGracias.",
  );

export default function DeleteAccountPage() {
  const t = useTranslations("deleteAccount");

  const steps = t.raw("steps") as string[];
  const deletedItems = t.raw("deletedItems") as { cat: string; data: string }[];
  const restItems = t.raw("restItems") as { title: string; body: string }[];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("backHome")}
          </Link>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4 uppercase tracking-wider">
              <Trash2 className="h-3.5 w-3.5" />
              {t("badge")}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{t("title")}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t("subtitle")}</p>
            <p className="text-sm text-muted-foreground mt-4">{t("lastUpdated")}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-10">
            <p className="text-muted-foreground leading-relaxed">{t("intro")}</p>

            {/* Opción 1 — in-app */}
            <div>
              <h2 className="text-xl font-bold mb-4">{t("opt1Title")}</h2>
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-muted-foreground mt-4">{t("opt1Note")}</p>
            </div>

            {/* Opción 2 — email */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("opt2Title")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{t("opt2Body")}</p>
              <a
                href={MAILTO}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail className="h-4 w-4" />
                {t("opt2Button")}
              </a>
              <p className="text-sm text-muted-foreground mt-4">{t("opt2Note")}</p>
            </div>

            {/* Qué se elimina */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("deletedTitle")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{t("deletedIntro")}</p>
              <div className="space-y-3">
                {deletedItems.map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="mt-0.5">
                      <Database className="h-5 w-5 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.cat}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{item.data}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Qué ocurre con el resto */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("restTitle")}</h2>
              <ul className="space-y-3">
                {restItems.map((item, i) => (
                  <li key={i} className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">{item.title}:</span> {item.body}
                  </li>
                ))}
              </ul>
            </div>

            {/* Aviso irreversible */}
            <div className="flex gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-900 leading-relaxed text-sm">
                <span className="font-bold">{t("warningLabel")}</span> {t("warning")}
              </p>
            </div>

            {/* Contacto */}
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h2 className="text-xl font-bold mb-3">{t("helpTitle")}</h2>
              <p className="text-muted-foreground mb-4">{t("helpBody")}</p>
              <p className="text-sm">
                <span className="font-medium">Email:</span>{" "}
                <a href="mailto:alfombrados2023@gmail.com" className="text-primary hover:underline">
                  alfombrados2023@gmail.com
                </a>
              </p>
              <Link href="/app-privacy" className="inline-block mt-4 text-primary hover:underline font-medium text-sm">
                {t("privacyLink")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
