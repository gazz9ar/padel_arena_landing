import { LazyMotion, domAnimation, m } from 'framer-motion';
import type { ReactNode } from 'react';

export { m };
export { AnimatePresence } from 'framer-motion';

/**
 * Wrap each island's root so `m.*` components get the domAnimation feature
 * set — a fraction of the bundle of the eager `motion.*` import. `strict`
 * throws in dev if a full `motion.*` component sneaks back in.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
	return (
		<LazyMotion features={domAnimation} strict>
			{children}
		</LazyMotion>
	);
}
