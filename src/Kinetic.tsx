import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate} from './fonts';
import {SCENES} from './scenes';
import {H, PAPER, W} from './theme';

export const FocusKinetic: React.FC = () => {
	const f = useCurrentFrame();
	const scene = SCENES.find((s) => f >= s.start && f < s.end) ?? SCENES[SCENES.length - 1];
	const Comp = scene.C;
	return (
		<AbsoluteFill style={{background: PAPER}}>
			<FontGate>
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: W,
						height: H,
						overflow: 'hidden',
						transform: 'scale(2)',
						transformOrigin: '0 0',
					}}
				>
					<Comp key={scene.start} f={f - scene.start} />
				</div>
			</FontGate>
		</AbsoluteFill>
	);
};
