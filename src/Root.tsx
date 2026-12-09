import React from 'react';
import {Composition} from 'remotion';
import {FocusKinetic} from './Kinetic';
import {FPS, FRAMES, H, W} from './theme';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="FocusKinetic"
		component={FocusKinetic}
		durationInFrames={FRAMES}
		fps={FPS}
		width={W * 2}
		height={H * 2}
	/>
);
