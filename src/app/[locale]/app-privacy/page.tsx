"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowLeft, Smartphone, Share2, Lock, Trash2 } from "lucide-react";

/**
 * Política de privacidad de la APP MÓVIL Alfombra2 (com.alfombrados.erp).
 *
 * Documento separado de /privacy, que cubre solo la tienda online: son
 * servicios distintos con datos distintos. Esta es la URL que se declara en
 * Google Play Console y App Store Connect, y el revisor la abre para
 * comprobar que describe las prácticas de datos de la app.
 */
export default function AppPrivacyPage() {
  const t = useTranslations("appPrivacy");

  const dataGroups = t.raw("dataGroups") as { title: string; body: string }[];
  const thirdParties = t.raw("thirdParties") as { name: string; data: string; when: string }[];
  const securityItems = t.raw("securityItems") as string[];
  const rights = t.raw("rights") as { label: string; body: string }[];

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
              <Smartphone className="h-3.5 w-3.5" />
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

            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <p className="leading-relaxed">
                <span className="font-semibold">{t("highlightLabel")}</span> {t("highlight")}
              </p>
            </div>

            {/* 1 · Responsable */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s1Title")}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {t("s1Body")}{" "}
                <a href="mailto:alfombrados2023@gmail.com" className="text-primary hover:underline">
                  alfombrados2023@gmail.com
                </a>
                .
              </p>
            </div>

            {/* 2 · Qué datos maneja */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s2Title")}</h2>
              <div className="space-y-3">
                {dataGroups.map((group, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="font-semibold text-sm">{group.title}</p>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{group.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 · Terceros */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s3Title")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{t("s3Body")}</p>
              <div className="space-y-3">
                {thirdParties.map((party, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="mt-0.5">
                      <Share2 className="h-5 w-5 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{party.name}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{party.data}</p>
                      <p className="text-xs text-muted-foreground/80 mt-1 italic">{party.when}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">{t("s3Note")}</p>
            </div>

            {/* 4 · Dónde se almacenan */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s4Title")}</h2>
              <p className="text-muted-foreground leading-relaxed">{t("s4Body")}</p>
            </div>

            {/* 5 · Seguridad */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s5Title")}</h2>
              <ul className="space-y-2">
                {securityItems.map((item, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <Lock className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-4">{t("s5Note")}</p>
            </div>

            {/* 6 · Retención */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s6Title")}</h2>
              <p className="text-muted-foreground leading-relaxed">{t("s6Body")}</p>
            </div>

            {/* 7 · Derechos */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s7Title")}</h2>
              <ul className="space-y-3">
                {rights.map((right, i) => (
                  <li key={i} className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">{right.label}:</span> {right.body}
                  </li>
                ))}
              </ul>
              <Link
                href="/delete-account"
                className="inline-flex items-center gap-2 mt-5 text-primary hover:underline font-medium text-sm"
              >
                <Trash2 className="h-4 w-4" />
                {t("deleteLink")}
              </Link>
            </div>

            {/* 8 · Menores */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s8Title")}</h2>
              <p className="text-muted-foreground leading-relaxed">{t("s8Body")}</p>
            </div>

            {/* 9 · Cambios */}
            <div>
              <h2 className="text-xl font-bold mb-3">{t("s9Title")}</h2>
              <p className="text-muted-foreground leading-relaxed">{t("s9Body")}</p>
            </div>

            {/* 10 · Contacto */}
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h2 className="text-xl font-bold mb-3">{t("s10Title")}</h2>
              <p className="text-muted-foreground mb-4">{t("s10Body")}</p>
              <p className="text-sm">
                <span className="font-medium">Email:</span>{" "}
                <a href="mailto:alfombrados2023@gmail.com" className="text-primary hover:underline">
                  alfombrados2023@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
