import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Détermine la classe SRRI basée sur la volatilité
 * @param volatilite - Valeur de volatilité en pourcentage
 * @returns Index SRRI (1-7)
 */
export function determineClasseSRRI(volatilite: number): number {
  if (volatilite < 0.5) return 1;
  if (volatilite < 2) return 2;
  if (volatilite < 5) return 3;
  if (volatilite < 10) return 4;
  if (volatilite < 15) return 5;
  if (volatilite < 25) return 6;
  return 7;
}

/**
 * Obtient les classes de notation basées sur le rang
 */
export function getNotationClasses(rank: number, total: number): string[] {
  const selectedCount = Math.ceil((rank / total) * 5);
  const classes = Array(5).fill('conseil-default');
  for (let i = 0; i < selectedCount; i++) {
    classes[i] = 'conseil-default conseil-selected';
  }
  return classes;
}

/**
 * Obtient le texte d'estimation basé sur le rang
 */
export function getEstimationText(rank: number): string {
  const estimations: Record<number, string> = {
    1: 'Très mauvais',
    2: 'Mauvais',
    3: 'Moyen',
    4: 'Bon',
    5: 'Très bon',
  };
  return estimations[rank] || '';
}

/**
 * Formate une valeur en pourcentage
 */
export function formatPercent(value: number | undefined | null, decimals = 2): string {
  if (value === undefined || value === null || isNaN(value)) return '-';
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Formate une date pour l'affichage
 */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('fr-FR', options || { month: 'long', year: 'numeric' });
}
