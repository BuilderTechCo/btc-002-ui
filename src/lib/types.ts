// Vocabulario compartido del Design System.
// Una sola definición para las unidades que se repiten en varios componentes.

/** Escala de tamaño de tres pasos. */
export type Size3 = 'sm' | 'md' | 'lg';

/** Escala de tamaño de dos pasos. */
export type Size2 = 'sm' | 'md';

/** Alineación dentro de un contenedor. */
export type Alignment = 'start' | 'center' | 'end';

/** Orientación de ejes. */
export type Orientation = 'horizontal' | 'vertical';

/** Lado de anclaje. */
export type Side = 'top' | 'bottom' | 'start' | 'end';

/** Color semántico completo. */
export type Tone =
  'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/** Color semántico de estado (sin neutro). */
export type StatusTone = 'brand' | 'success' | 'warning' | 'danger' | 'info';

/** Peso visual completo. */
export type Emphasis = 'strong' | 'soft' | 'outline' | 'quiet';

/** Peso visual sin variante suave. */
export type ActionEmphasis = 'strong' | 'outline' | 'quiet';

/** Apariencia de superficie de campo. */
export type Appearance = 'default' | 'filled' | 'outline';
