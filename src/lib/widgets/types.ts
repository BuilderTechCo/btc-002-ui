// Tipos de datos de los widgets de dominio. Son datos recibidos por props:
// el paquete no define estados, organizaciones ni catálogos de negocio.

export interface WidgetStage {
  id: string;
  label: string;
  count: number;
  rate?: string;
}

export interface WidgetState {
  id: string;
  label: string;
  count: number;
  preview?: { company: string; domain: string };
  retryLabel?: string;
}

export interface WidgetCompanyScore {
  company: string;
  score: number | string;
  lastActivity?: string;
}

export interface WidgetEvent {
  company: string;
  action: string;
  relativeDate?: string;
  absoluteDate?: string;
}

export interface WidgetSource {
  label: string;
  share: string;
}

export interface WidgetField {
  field: string;
  completeness: number | string;
}

export interface WidgetLevel {
  level: string;
  count: number;
}

export interface WidgetNoFollowUp {
  company: string;
  daysWithoutActivity: number;
}
