/** Do menor para o maior. Os valores em rem estão em `_sizes.scss`. */
export const AVATAR_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
export type AvatarSize = (typeof AVATAR_SIZES)[number]
