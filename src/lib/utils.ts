/**
 * Convierte un nombre de icono o string en un emoji correspondiente
 */
export const getEmoji = (icono: string) => {
    switch (icono) {
        case 'shopping-cart': return '🛒'
        case 'car': return '🚗'
        case 'zap': return '⚡'
        case 'coffee': return '☕'
        case 'home': return '🏠'
        case 'shopping-bag': return '🛍️'
        case 'heart': return '❤️'
        case 'gift': return '🎁'
        case 'utensils': return '🍽️'
        case 'plane': return '✈️'
        case 'trending-up': return '📈'
        case 'plus': return '➕'
        default:
            // Si ya es un emoji, devolverlo
            if (/\p{Emoji}/u.test(icono)) return icono;
            return '💸'
    }
}

/**
 * Formatea un número como moneda de Paraguay (Gs.)
 */
export const formatCurrency = (monto: number | string) => {
    const val = typeof monto === 'string' ? parseFloat(monto) : monto
    return `Gs. ${val.toLocaleString('es-PY')}`
}
