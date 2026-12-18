/** Os tamanhos do ponto, `xs` a `xl`, como os de quem o leva. */
export const NOTIFICATION_BADGE_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
export type NotificationBadgeSize = (typeof NOTIFICATION_BADGE_SIZES)[number]
