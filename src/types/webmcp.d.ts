// Types de WebMCP (brouillon du W3C Web Machine Learning Community Group, doc Chrome relue le
// 12/12/2026) : le strict nécessaire au site, écrit à la main pour ne pas ajouter de paquet.
// API absente de la plupart des navigateurs : toujours tester `document.modelContext` avant usage.

import "react";

export interface OutilWebMcp {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    untrustedContentHint?: boolean;
    consequentialHint?: boolean;
  };
  execute: (entree: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<string>;
}

export interface ModelContext extends EventTarget {
  registerTool: (outil: OutilWebMcp, options?: { signal?: AbortSignal }) => Promise<void>;
  /** Chrome 160 et plus : les agents attendent la fin de l'enregistrement. */
  waitForToolsUntil?: (promesse: Promise<unknown>) => void;
}

declare global {
  interface Document {
    readonly modelContext?: ModelContext;
  }
  interface SubmitEvent {
    /** Vrai quand l'envoi suit un remplissage par un agent (API déclarative). */
    readonly agentInvoked?: boolean;
    respondWith?: (reponse: Promise<unknown>) => void;
  }
}

// T reprend la signature des interfaces de React, obligatoire pour les compléter.
/* eslint-disable @typescript-eslint/no-unused-vars */
declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
