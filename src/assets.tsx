import React from 'react';
import {BLUE, INK, PILL_BLUE, SANS} from './theme';

export const Folder: React.FC<{w?: number; style?: React.CSSProperties}> = ({w = 92, style}) => {
	const h = w * 0.82;
	return (
		<div style={{width: w, height: h, position: 'absolute', ...style}}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: w * 0.6,
					height: h * 0.3,
					borderRadius: '6px 6px 0 0',
					background: '#4FB6E8',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: h * 0.14,
					width: w,
					height: h * 0.86,
					borderRadius: w * 0.09,
					background: 'linear-gradient(180deg, #86DAF8 0%, #5CC5F0 52%, #3FABE2 100%)',
					boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), 0 3px 8px rgba(45,130,180,0.16)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: w * 0.07,
					right: w * 0.07,
					top: h * 0.24,
					height: h * 0.1,
					borderRadius: 3,
					background: 'rgba(255,255,255,0.26)',
				}}
			/>
		</div>
	);
};

const THUMB_GRADS = [
	'linear-gradient(140deg, #2A1E2C 0%, #6E3B5A 55%, #C4677E 100%)',
	'linear-gradient(140deg, #1B2026 0%, #38424E 60%, #7A8DA0 100%)',
	'linear-gradient(140deg, #3A2320 0%, #8A5A4A 60%, #D8A08B 100%)',
	'linear-gradient(140deg, #232033 0%, #4C4370 60%, #8E86B8 100%)',
	'linear-gradient(140deg, #2C2C2A 0%, #5C5C58 60%, #A9A9A2 100%)',
	'linear-gradient(140deg, #1F2A22 0%, #47634E 60%, #8FB79A 100%)',
];

export const Thumb: React.FC<{s?: number; variant: number; style?: React.CSSProperties}> = ({
	s = 40,
	variant,
	style,
}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: 2,
			background: THUMB_GRADS[variant % THUMB_GRADS.length],
			boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
			position: 'absolute',
			...style,
		}}
	>
		<div
			style={{
				position: 'absolute',
				left: s * 0.15,
				top: s * 0.5,
				width: s * 0.55,
				height: s * 0.18,
				borderRadius: 2,
				background: 'rgba(255,255,255,0.22)',
			}}
		/>
		<div
			style={{
				position: 'absolute',
				left: s * 0.5,
				top: s * 0.18,
				width: s * 0.26,
				height: s * 0.22,
				borderRadius: 2,
				background: 'rgba(255,255,255,0.14)',
			}}
		/>
	</div>
);

export const CounterBadge: React.FC<{n: number; s?: number; style?: React.CSSProperties}> = ({
	n,
	s = 17,
	style,
}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: '#141413',
			color: '#fff',
			fontSize: s * 0.52,
			fontWeight: 600,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			position: 'absolute',
			...style,
		}}
	>
		{n}
	</div>
);

export const KeyCap: React.FC<{
	size: number;
	label?: string;
	rx?: number;
	ry?: number;
	rz?: number;
	style?: React.CSSProperties;
}> = ({size, label, rx = 0, ry = 0, rz = 0, style}) => (
	<div style={{width: size, height: size, perspective: size * 5, position: 'absolute', ...style}}>
		<div
			style={{
				width: '100%',
				height: '100%',
				transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
				transformStyle: 'preserve-3d',
				position: 'relative',
			}}
		>
			<div
				style={{
					position: 'absolute',
					left: size * 0.035,
					top: size * 0.075,
					width: '93%',
					height: '100%',
					borderRadius: size * 0.18,
					background: 'linear-gradient(180deg, #CDCDC8 0%, #A8A8A3 60%, #8F8F8A 100%)',
					boxShadow: `0 ${size * 0.05}px ${size * 0.1}px rgba(0,0,0,0.22)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: size * 0.16,
					background: 'linear-gradient(145deg, #FFFFFF 0%, #F4F4F2 55%, #DEDED9 100%)',
					boxShadow: `0 ${size * 0.045}px ${size * 0.12}px rgba(0,0,0,0.2), inset 0 ${size * 0.012}px 0 rgba(255,255,255,0.95), inset 0 0 0 ${Math.max(
						1,
						size * 0.018,
					)}px rgba(0,0,0,0.05)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: size * 0.11,
						borderRadius: size * 0.1,
						background: 'linear-gradient(145deg, #FDFDFC, #EDEDEA)',
						boxShadow: `inset 0 -${size * 0.02}px 0 rgba(0,0,0,0.08), inset 0 ${
							size * 0.02
						}px 0 rgba(255,255,255,0.9)`,
					}}
				/>
				{label ? (
					<div
						style={{
							position: 'absolute',
							inset: 0,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: size * 0.3,
							fontWeight: 600,
							color: '#8A8A87',
							fontFamily: SANS,
						}}
					>
						{label}
					</div>
				) : null}
			</div>
		</div>
	</div>
);

export const KeyCapShadow: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
	<div
		style={{
			width: size * 0.9,
			height: size * 0.16,
			borderRadius: '50%',
			background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.18), rgba(0,0,0,0) 70%)',
			position: 'absolute',
			...style,
		}}
	/>
);

export const DiscStack: React.FC<{w?: number; style?: React.CSSProperties}> = ({w = 88, style}) => {
	const n = 15;
	const eh = w * 0.2;
	const step = w * 0.05;
	return (
		<div style={{width: w, height: w * 0.92, position: 'absolute', ...style}}>
			<div
				style={{
					position: 'absolute',
					left: w * 0.06,
					top: w * 0.86,
					width: w * 0.9,
					height: w * 0.12,
					borderRadius: '50%',
					background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.16), rgba(0,0,0,0) 70%)',
				}}
			/>
			{Array.from({length: n}).map((_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: (i % 2) * w * 0.01,
						top: (n - 1 - i) * step,
						width: w,
						height: eh,
						borderRadius: '50%',
						background: 'linear-gradient(180deg, #F2F2F0 0%, #C6C6C2 46%, #8B8B87 100%)',
						boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.7)',
					}}
				/>
			))}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: w,
					height: eh,
					borderRadius: '50%',
					background: 'radial-gradient(52% 62% at 50% 42%, #FFFFFF 0%, #D8D8D4 58%, #A6A6A2 100%)',
					boxShadow: 'inset 0 0 0 1px rgba(110,110,106,0.35)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: w * 0.18,
					top: eh * 0.28,
					width: w * 0.64,
					height: eh * 0.4,
					borderRadius: '50%',
					border: '1px solid rgba(120,120,116,0.5)',
				}}
			/>
		</div>
	);
};

export const SelectPill: React.FC<{
	w: number;
	h: number;
	fontSize: number;
	style?: React.CSSProperties;
}> = ({w, h, fontSize, style}) => (
	<div style={{width: w, height: h, position: 'absolute', ...style}}>
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: PILL_BLUE,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: SANS,
				fontWeight: 800,
				fontSize,
				letterSpacing: -fontSize * 0.03,
				color: INK,
				boxShadow: 'inset 0 0 0 1px rgba(30,120,200,0.18)',
			}}
		>
			flow
		</div>
		<div
			style={{
				position: 'absolute',
				left: -4,
				top: -h * 0.62,
				width: 1.6,
				height: h * 0.62,
				background: BLUE,
			}}
		/>
		<div
			style={{
				position: 'absolute',
				left: -7.3,
				top: -h * 0.62 - 3.3,
				width: 7,
				height: 7,
				borderRadius: '50%',
				background: BLUE,
			}}
		/>
		<div
			style={{
				position: 'absolute',
				right: -h * 0.5,
				bottom: -4,
				width: h * 0.5,
				height: 1.6,
				background: BLUE,
			}}
		/>
		<div
			style={{
				position: 'absolute',
				right: -h * 0.5 - 3.5,
				bottom: -7.3,
				width: 7,
				height: 7,
				borderRadius: '50%',
				background: BLUE,
			}}
		/>
	</div>
);

export const RingText: React.FC<{
	id: string;
	cx: number;
	cy: number;
	r: number;
	fontSize: number;
	rotate: number;
	word?: string;
	repeat?: number;
	color?: string;
}> = ({id, cx, cy, r, fontSize, rotate, word = 'flow', repeat = 10, color = INK}) => (
	<svg width={702} height={494} style={{position: 'absolute', left: 0, top: 0}}>
		<defs>
			<path
				id={`ring-${id}`}
				d={`M ${cx} ${cy - r} a ${r} ${r} 0 1 1 0 ${2 * r} a ${r} ${r} 0 1 1 0 ${-2 * r}`}
			/>
		</defs>
		<text
			fontFamily={SANS}
			fontWeight={800}
			fontSize={fontSize}
			fill={color}
			letterSpacing={fontSize * 0.06}
			transform={`rotate(${rotate} ${cx} ${cy})`}
		>
			<textPath href={`#ring-${id}`}>
				{Array.from({length: repeat})
					.map(() => `${word} · `)
					.join('')}
			</textPath>
		</text>
	</svg>
);

export const SpeechPill: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) => (
	<div
		style={{
			position: 'absolute',
			background: '#141413',
			color: '#fff',
			fontFamily: SANS,
			fontWeight: 700,
			fontSize: 7.5,
			letterSpacing: 1.2,
			padding: '5px 10px',
			borderRadius: 30,
			whiteSpace: 'nowrap',
			...style,
		}}
	>
		{text}
	</div>
);

export const Bubble: React.FC<{letter: string; s?: number; style?: React.CSSProperties}> = ({
	letter,
	s = 21,
	style,
}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: '#141413',
			color: '#fff',
			fontFamily: SANS,
			fontWeight: 700,
			fontSize: s * 0.42,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			position: 'absolute',
			boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
			...style,
		}}
	>
		{letter}
	</div>
);

export const WaveIcon: React.FC<{s: number; style?: React.CSSProperties}> = ({s, style}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: '#141413',
			position: 'absolute',
			...style,
		}}
	>
		<svg viewBox="0 0 100 100" width={s} height={s} style={{position: 'absolute', inset: 0}}>
			<path
				d="M20 56 L32 56 L41 32 L51 68 L59 42 L65 56 L80 56"
				fill="none"
				stroke="#fff"
				strokeWidth="7.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	</div>
);

export const PlusBadge: React.FC<{s: number; style?: React.CSSProperties}> = ({s, style}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: '#141413',
			position: 'absolute',
			boxShadow: '0 0 0 ' + s * 0.16 + 'px rgba(20,20,20,0.07)',
			...style,
		}}
	>
		<div
			style={{
				position: 'absolute',
				left: s * 0.5 - s * 0.03,
				top: s * 0.2,
				width: s * 0.06,
				height: s * 0.6,
				borderRadius: 2,
				background: '#fff',
			}}
		/>
		<div
			style={{
				position: 'absolute',
				left: s * 0.2,
				top: s * 0.5 - s * 0.03,
				width: s * 0.6,
				height: s * 0.06,
				borderRadius: 2,
				background: '#fff',
			}}
		/>
	</div>
);

export const OnAirBadge: React.FC<{s: number; style?: React.CSSProperties}> = ({s, style}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: '#fff',
			border: '1.4px solid #141413',
			position: 'absolute',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			flexDirection: 'column',
			fontFamily: SANS,
			fontWeight: 700,
			fontSize: s * 0.2,
			lineHeight: 1.1,
			color: '#141413',
			letterSpacing: 0.4,
			...style,
		}}
	>
		<div>ON</div>
		<div>AIR</div>
	</div>
);

export const Smiley: React.FC<{s: number; style?: React.CSSProperties}> = ({s, style}) => (
	<div style={{width: s, height: s, position: 'absolute', ...style}}>
		<svg viewBox="0 0 100 100" width={s} height={s}>
			<circle cx="50" cy="50" r="46" fill="#F3C23F" />
			<circle cx="36" cy="40" r="6.5" fill="#5B4A16" />
			<circle cx="64" cy="40" r="6.5" fill="#5B4A16" />
			<path
				d="M32 60 Q50 78 68 60"
				fill="none"
				stroke="#5B4A16"
				strokeWidth="5"
				strokeLinecap="round"
			/>
		</svg>
	</div>
);

export const StarMark: React.FC<{s: number; style?: React.CSSProperties}> = ({s, style}) => (
	<svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', ...style}}>
		{Array.from({length: 6}).map((_, i) => (
			<ellipse
				key={i}
				cx="50"
				cy="50"
				rx="4.5"
				ry="44"
				fill="#141413"
				transform={`rotate(${i * 30} 50 50)`}
			/>
		))}
	</svg>
);

export const BrickChip: React.FC<{name: string; w: number; style?: React.CSSProperties}> = ({
	name,
	w,
	style,
}) => (
	<div
		style={{
			width: w,
			height: 15,
			background: '#1D1D1C',
			color: '#fff',
			fontFamily: SANS,
			fontWeight: 500,
			fontSize: 6.2,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			position: 'absolute',
			letterSpacing: 0.2,
			...style,
		}}
	>
		{name}
	</div>
);

export const WhiteChip: React.FC<{w: number; style?: React.CSSProperties}> = ({w, style}) => (
	<div
		style={{
			width: w,
			height: 15,
			background: '#fff',
			boxShadow: '0 1px 3px rgba(0,0,0,0.18)',
			position: 'absolute',
			...style,
		}}
	/>
);
