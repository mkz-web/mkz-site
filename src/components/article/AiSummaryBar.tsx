"use client";

import styled from "@emotion/styled";
import { theme } from "@/lib/theme";
import { SITE, ui, type Locale } from "@/lib/i18n";
import { ASSISTANTS_IA } from "@/lib/assistants-ia";

/**
 * Barre « Résumer avec l'IA » : des liens profonds qui ouvrent l'assistant
 * du visiteur avec une invite pré-remplie contenant l'URL canonique de la page.
 *
 * Double rôle : service au lecteur pressé, et GEO. Chaque clic fait lire l'URL
 * par un moteur IA, avec citation à la clé : prolongement direct du déblocage
 * des crawlers IA (11/06/2026) et du contenu citable (TL;DR, llms-full.txt).
 *
 * Aucun de ces patterns n'est documenté par son éditeur : ce sont des
 * conventions observées, qui peuvent changer sans préavis. Un bouton qui ouvre
 * une page vierge trahit la promesse de la barre : re-mesurer en NAVIGATEUR
 * RÉEL (jamais en curl, bot-walls) avant chaque déploiement, et dès qu'un
 * bouton semble mort.
 *
 * La barre est du chrome, pas du contenu : elle ne passe ni par les blocs
 * d'article ni par articleToPlainText(), donc elle n'entre ni dans llms.txt ni
 * dans llms-full.txt. Liens utilitaires, donc nofollow.
 */

// Libellé sur sa propre ligne : dans la colonne d'article (680 px), les puces
// tiennent alors sur UNE rangée, là où un libellé en ligne les cassait
// (mesuré à 1280 px). À 375 px, deux rangées de puces, sans débordement.
const Bar = styled.div`
  margin-top: 24px;
  padding: 14px 18px 16px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.surfaceAlt};
`;

const Label = styled.p`
  font-family: ${theme.fonts.mono};
  font-size: 13px;
  line-height: 1.5;
  color: ${theme.colors.text};
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 12px;
  margin-top: 10px;
`;

const Chip = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.surface};
  color: ${theme.colors.accent};
  font-size: 14.5px;
  font-weight: 600;
  transition: border-color 0.2s ${theme.easing}, color 0.2s ${theme.easing};

  &:hover {
    border-color: ${theme.colors.ctaInk};
    color: ${theme.colors.ctaInk};
  }
`;

export default function AiSummaryBar({
  path,
  locale = "fr",
}: {
  /** Chemin canonique de la page (ex. /conseils/seo/audit-seo/). */
  path: string;
  locale?: Locale;
}) {
  const t = ui[locale].article.aiBar;
  const encoded = encodeURIComponent(t.prompt(`${SITE}${path}`));

  return (
    <Bar role="group" aria-label={t.groupAria}>
      <Label>{t.label}</Label>
      <ChipRow>
        {ASSISTANTS_IA.map((a) => (
          <Chip
            key={a.nom}
            href={a.href(encoded)}
            target="_blank"
            rel={a.rel}
            data-resume-ia={a.cle}
            aria-label={t.chipAria(a.nom)}
          >
            {a.nom}
          </Chip>
        ))}
      </ChipRow>
    </Bar>
  );
}
