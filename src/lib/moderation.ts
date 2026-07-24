/**
 * Algoritmo de Moderación Inteligente para la Red de Oración Comunitaria
 */

// Lista de palabras no sagradas / malsonantes / insultos / spam
const BANNED_TERMS = [
  'puta', 'puto', 'mierda', 'carajo', 'pendejo', 'pendeja', 'maldito', 'maldita',
  'idiota', 'estupido', 'estúpida', 'maricon', 'bitch', 'fuck', 'shit', 'asshole',
  'casino', 'poker', 'betting', 'cripto', 'crypto', 'bitcoin', 'whatsapp', 'telegram',
  'sexo', 'porn', 'porno', 'xnnx', 'viagra', 'drogas', 'comprar seguidores'
];

export interface ModerationResult {
  isApproved: boolean;
  status: 'approved' | 'flagged';
  reason?: string;
}

/**
 * Analiza el texto de una intención de oración antes de ser guardada en la base de datos
 */
export function analyzeIntentionText(text: string): ModerationResult {
  if (!text || text.trim().length < 10) {
    return {
      isApproved: false,
      status: 'flagged',
      reason: 'La intención es demasiado corta. Por favor escribe al menos 10 caracteres.'
    };
  }

  if (text.length > 800) {
    return {
      isApproved: false,
      status: 'flagged',
      reason: 'Excede la longitud máxima permitida (800 caracteres).'
    };
  }

  const lower = text.toLowerCase();

  // 1. Verificación de vocabulario
  for (const term of BANNED_TERMS) {
    if (lower.includes(term)) {
      return {
        isApproved: false,
        status: 'flagged',
        reason: `Contiene términos no permitidos o inapropiados para un entorno de oración ("${term}").`
      };
    }
  }

  // 2. Detección de caracteres repetitivos insustanciales (ej: "aaaaaaaaaa")
  if (/(.)\1{6,}/.test(text)) {
    return {
      isApproved: false,
      status: 'flagged',
      reason: 'Detección de patrones de caracteres repetidos ilógicamente (spam).'
    };
  }

  // 3. Detección de enlaces sospechosos
  if (/https?:\/\/[^\s]+/.test(text) || /www\.[^\s]+/.test(text)) {
    return {
      isApproved: false,
      status: 'flagged',
      reason: 'No se permiten enlaces externos en las peticiones de oración por seguridad.'
    };
  }

  // 4. Detección de gritos / mayúsculas excesivas (>75% mayúsculas en textos largos)
  const lettersOnly = text.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, '');
  if (lettersOnly.length > 20) {
    const uppercaseCount = text.split('').filter(char => char >= 'A' && char <= 'Z').length;
    if (uppercaseCount / lettersOnly.length > 0.8) {
      return {
        isApproved: false,
        status: 'flagged',
        reason: 'Texto escrito casi en su totalidad en mayúsculas sostenidas.'
      };
    }
  }

  // Texto aprobado por el filtro automático
  return {
    isApproved: true,
    status: 'approved'
  };
}

/**
 * Determina si una petición debe ocultarse basado en reportes de la comunidad
 */
export function shouldHideIntention(status: string, flaggedCount: number = 0): boolean {
  if (status === 'flagged') return true;
  if (flaggedCount >= 3) return true; // Auto-moderación comunitaria al llegar a 3 reportes
  return false;
}
