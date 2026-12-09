import React from 'react';
import {
	BrickChip,
	Bubble,
	CounterBadge,
	Folder,
	KeyCap,
	OnAirBadge,
	PlusBadge,
	RingText,
	SelectPill,
	Smiley,
	StarMark,
	Thumb,
	WaveIcon,
	WhiteChip,
} from './assets';
import {easeInOut, easeOut, easeOutBack, hash, INK, lerp, ramp, SANS, SERIF, track} from './theme';

const center = (x: number, y: number, extra?: React.CSSProperties): React.CSSProperties => ({
	position: 'absolute',
	left: x,
	top: y,
	transform: 'translate(-50%, -50%)',
	whiteSpace: 'nowrap',
	...extra,
});

const Sans: React.CSSProperties = {
	fontFamily: SANS,
	fontWeight: 800,
	color: INK,
	letterSpacing: -2,
};
const Serif: React.CSSProperties = {
	fontFamily: SERIF,
	fontStyle: 'italic',
	fontWeight: 400,
	color: INK,
};

const jitter = (f: number, seed: number, amp = 2) => {
	const step = Math.floor(f / 2);
	return (hash(seed * 13.7 + step * 7.3) - 0.5) * 2 * amp;
};

// S1 / S10 — "i'm" with a tumbling keycap
const ImScene: React.FC<{f: number}> = ({f}) => {
	const drop = easeOutBack(ramp(f, 2, 9));
	const mIn = ramp(f, 10, 14);
	const settle = ramp(f, 18, 27);
	return (
		<>
			<div
				style={center(138, 170, {
					...Serif,
					fontSize: 66,
					transform: `translate(-50%, -50%) translate(${jitter(f, 1)}, ${jitter(f, 2)})`,
				})}
			>
				i
			</div>
			<div
				style={{
					position: 'absolute',
					left: 292,
					top: 104 + (1 - drop) * -150,
					width: 84,
					height: 84,
					transform: `translate(-50%, -50%) rotateZ(${lerp(-36, -4, drop) + jitter(f, 3, 1.4)}deg)`,
					filter: drop < 0.98 ? `blur(${lerp(2.4, 0, drop)}px)` : undefined,
				}}
			>
				<KeyCap size={84} rx={16} ry={-8} rz={0} style={{left: 0, top: 0}} />
			</div>
			{settle < 1 ? (
				<>
					<div
						style={{
							position: 'absolute',
							left: 292,
							top: 104,
							width: 84,
							height: 84,
							transform: `translate(-50%, -50%) rotateZ(${lerp(-36, -4, drop)}deg) translateX(${
								(1 - settle) * 26
							}px) translateY(${(1 - settle) * 10}px)`,
							opacity: (1 - settle) * 0.22,
							filter: 'blur(2px)',
						}}
					>
						<KeyCap size={84} rx={16} ry={-8} rz={0} style={{left: 0, top: 0}} />
					</div>
					<div
						style={{
							position: 'absolute',
							left: 292,
							top: 104,
							width: 84,
							height: 84,
							transform: `translate(-50%, -50%) rotateZ(${lerp(-36, -4, drop)}deg) translateX(${
								-(1 - settle) * 22
							}px) translateY(${-(1 - settle) * 8}px)`,
							opacity: (1 - settle) * 0.16,
							filter: 'blur(2.4px)',
						}}
					>
						<KeyCap size={84} rx={16} ry={-8} rz={0} style={{left: 0, top: 0}} />
					</div>
				</>
			) : null}
			<div
				style={center(392, 172, {
					...Serif,
					fontSize: 66,
					opacity: mIn,
					transform: `translate(-50%, -50%) translateY(${(1 - mIn) * 16}px) translate(${jitter(
						f,
						4,
					)}px, ${jitter(f, 5)}px)`,
					filter: mIn < 1 ? `blur(${(1 - mIn) * 2}px)` : undefined,
				})}
			>
				m
			</div>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					filter: `blur(${track(
						[
							[0, 0],
							[22, 0],
							[27, 1.1],
							[30, 0.4],
						],
						f,
					)}px)`,
					pointerEvents: 'none',
				}}
			/>
		</>
	);
};

// S2 — Finder easter egg with the highlighted wordmark
const FinderScene: React.FC<{f: number}> = ({f}) => {
	const folders = [
		{x: 268, y: 62, w: 100, ph: 0.4},
		{x: 558, y: 218, w: 86, ph: 1.7},
		{x: 66, y: 206, w: 82, ph: 2.9},
		{x: 214, y: 318, w: 82, ph: 4.1},
		{x: 352, y: 336, w: 74, ph: 5.3},
		{x: 486, y: 128, w: 52, ph: 0.9},
	];
	const thumbs = [
		{x: 128, y: 118, n: 39, v: 0, ph: 0.7},
		{x: 505, y: 96, n: 3, v: 1, ph: 2.3},
		{x: 96, y: 318, n: 14, v: 2, ph: 3.6},
		{x: 442, y: 318, n: 40, v: 4, ph: 5.1},
	];
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: 100,
					top: 86,
					width: 502,
					height: 336,
					borderRadius: 10,
					background: '#FDFDFD',
					boxShadow: '0 22px 46px rgba(20,20,20,0.16), 0 2px 6px rgba(20,20,20,0.08)',
					border: '1px solid rgba(0,0,0,0.06)',
					overflow: 'hidden',
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						backgroundImage:
							'radial-gradient(circle at 22% 18%, rgba(0,0,0,0.018) 0 40%, transparent 41%)',
					}}
				/>
			</div>
			{folders.map((fd, i) => (
				<Folder
					key={i}
					w={fd.w}
					style={{
						left: fd.x,
						top: fd.y + Math.sin(f * 0.18 + fd.ph) * 3,
						transform: `rotateZ(${Math.sin(f * 0.1 + fd.ph) * 1.6}deg)`,
					}}
				/>
			))}
			{thumbs.map((t, i) => (
				<>
					<Thumb
						key={`t${i}`}
						s={52}
						variant={t.v}
						style={{
							left: t.x,
							top: t.y + Math.sin(f * 0.14 + t.ph) * 3.5,
							transform: `rotateZ(${Math.sin(f * 0.08 + t.ph) * 2}deg)`,
						}}
					/>
					<CounterBadge
						key={`c${i}`}
						n={t.n}
						style={{
							left: t.x + 40,
							top: t.y - 8 + Math.sin(f * 0.14 + t.ph) * 3.5,
						}}
					/>
				</>
			))}
			<SelectPill
				w={152}
				h={50}
				fontSize={38}
				style={{
					left: 272,
					top: 198 + Math.sin(f * 0.16 + 1) * 1.5,
				}}
			/>
		</>
	);
};

// S3 — serif "every thing" + orbiting letter bubbles
const LETTERS = ['E', 'V', 'E', 'R', 'Y', 'T', 'H', 'I', 'N', 'G'];
const EveryThingScene: React.FC<{f: number}> = ({f}) => {
	const w1 = ramp(f, 0, 7);
	const w2 = ramp(f, 4, 11);
	return (
		<>
			<div
				style={center(352, 152, {
					...Serif,
					fontSize: 60,
					opacity: w1,
					transform: `translate(-50%, -50%) rotate(-1.5deg) translateY(${(1 - w1) * 14}px)`,
					filter: w1 < 1 ? `blur(${(1 - w1) * 2.4}px)` : undefined,
				})}
			>
				every
			</div>
			<div
				style={center(360, 206, {
					...Serif,
					fontSize: 60,
					opacity: w2,
					transform: `translate(-50%, -50%) rotate(1deg) translateY(${(1 - w2) * 18}px)`,
					filter: w2 < 1 ? `blur(${(1 - w2) * 2.4}px)` : undefined,
				})}
			>
				thing
			</div>
			{LETTERS.map((ch, i) => {
				const appear = ramp(f, 9 + i * 0.9, 14 + i * 0.9);
				if (appear <= 0) return null;
				const a = ((i * 36 + f * 1.15) * Math.PI) / 180;
				const x = 352 + Math.cos(a) * 128;
				const y = 180 + Math.sin(a) * 78;
				return (
					<Bubble
						key={i}
						letter={ch}
						style={{
							left: x - 10.5,
							top: y - 10.5,
							transform: `scale(${easeOutBack(appear) * 1})`,
							opacity: Math.min(1, appear * 2),
						}}
					/>
				);
			})}
		</>
	);
};

// S4 — folder drift, black word pills, giant circular ring
const PILL_STYLE: React.CSSProperties = {
	position: 'absolute',
	background: '#141413',
	color: '#fff',
	fontFamily: SANS,
	fontWeight: 700,
	fontSize: 8.5,
	letterSpacing: 1,
	padding: '6px 11px',
	borderRadius: 30,
	whiteSpace: 'nowrap',
};
const RingScene: React.FC<{f: number}> = ({f}) => {
	const folders = [
		{x: 108, y: 78, w: 86, ph: 0.3},
		{x: 52, y: 190, w: 72, ph: 1.9},
		{x: 505, y: 66, w: 90, ph: 3.1},
		{x: 604, y: 176, w: 70, ph: 4.4},
		{x: 138, y: 336, w: 82, ph: 5.6},
		{x: 540, y: 344, w: 76, ph: 2.4},
	];
	const words = ['ALL', 'YOU', 'NEED'];
	const align = easeInOut(ramp(f, 34, 42));
	const exit = easeOut(ramp(f, 42, 47));
	const ringIn = ramp(f, 5, 15);
	const keyIn = ramp(f, 9, 16);
	return (
		<>
			{folders.map((fd, i) => (
				<Folder
					key={i}
					w={fd.w}
					style={{
						left: fd.x,
						top: fd.y + Math.sin(f * 0.15 + fd.ph) * 4,
						transform: `rotateZ(${Math.sin(f * 0.09 + fd.ph) * 2}deg)`,
					}}
				/>
			))}
			<SelectPill
				w={108}
				h={34}
				fontSize={26}
				style={{left: 46, top: 128 + Math.sin(f * 0.2) * 2}}
			/>
			<SelectPill
				w={96}
				h={30}
				fontSize={23}
				style={{left: 556, top: 292 + Math.cos(f * 0.18) * 2}}
			/>
			{words.map((w, i) => {
				if (f < 16) return null;
				const pop = easeOutBack(ramp(f, 16 + i * 2, 22 + i * 2));
				const spin = (f - 20) * 2.1 + i * 120;
				const a = (spin * Math.PI) / 180;
				const ox = 424 + Math.cos(a) * 48;
				const oy = 182 + Math.sin(a) * 40;
				const tx = lerp(ox, 548, align);
				const ty = lerp(oy, 142 + i * 30, align);
				return (
					<div
						key={w}
						style={{
							...PILL_STYLE,
							left: tx + exit * 300,
							top: ty,
							transform: `translate(-50%, -50%) scale(${pop})`,
							opacity: exit > 0 ? 1 - exit : 1,
						}}
					>
						{w}
					</div>
				);
			})}
			{ringIn > 0 ? (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						opacity: ringIn,
						transform: `scale(${lerp(0.7, 1, easeOut(ringIn))})`,
						transformOrigin: '428px 246px',
					}}
				>
					<RingText id="s4" cx={428} cy={246} r={224} fontSize={46} rotate={f * -0.6} repeat={7} />
				</div>
			) : null}
			{keyIn > 0 ? (
				<div
					style={{
						position: 'absolute',
						left: 428,
						top: 246,
						transform: `translate(-50%, -50%) scale(${easeOutBack(keyIn)})`,
					}}
				>
					<KeyCap
						size={86}
						label="fx"
						rx={14 + Math.sin(f * 0.2) * 8}
						ry={-6 + Math.cos(f * 0.16) * 6}
						rz={-8 + Math.sin(f * 0.12) * 4}
					/>
				</div>
			) : null}
		</>
	);
};

// S5 / S11 — logotype assembly
const LogoScene: React.FC<{f: number; alt?: boolean}> = ({f, alt}) => {
	const letters = ['f', 'l', 'o', 'w'];
	const xs = [318, 350, 388, 440];
	const order = alt ? [3, 1, 2, 0] : [0, 1, 2, 3];
	const iconIn = easeOutBack(ramp(f, 2, 9));
	const plusIn = ramp(f, 8, 13) * (1 - ramp(f, 30, 33));
	const onIn = easeOutBack(ramp(f, 12, 18));
	const ghostUp = ramp(f, 22, 28);
	const push = ramp(f, 24, 33);
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: 300,
					top: 236,
					width: 40,
					height: 40,
					borderRadius: '50%',
					border: '1.2px solid rgba(20,20,20,0.14)',
					transform: 'translate(-50%,-50%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 470,
					top: 214,
					width: 22,
					height: 22,
					borderRadius: '50%',
					border: '1.2px solid rgba(20,20,20,0.12)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 436,
					top: 216 - ghostUp * 14,
					width: 30,
					height: 30,
					borderRadius: '50%',
					background: '#fff',
					border: '1.2px solid rgba(20,20,20,0.3)',
					fontSize: 6,
					fontWeight: 700,
					color: '#141413',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					opacity: ghostUp > 0 && ghostUp < 1 ? 0.5 : 0,
				}}
			>
				ON
			</div>
			<WaveIcon
				s={86}
				style={{
					left: 262,
					top: 198,
					transform: `translate(-50%,-50%) scale(${iconIn}) rotate(${lerp(-18, 0, iconIn)}deg)`,
					opacity: Math.min(1, iconIn * 1.4),
				}}
			/>
			{letters.map((ch, i) => {
				const k = order.indexOf(i);
				const start = 2 + k * 2;
				const app = easeOutBack(ramp(f, start, start + 6));
				return (
					<div
						key={ch}
						style={center(xs[i], 238, {
							...Sans,
							fontSize: 84,
							letterSpacing: -4,
							opacity: Math.min(1, ramp(f, start, start + 3)),
							transform: `translate(-50%, -50%) translateY(${(1 - app) * 30}px)`,
						})}
					>
						{ch}
					</div>
				);
			})}
			<PlusBadge
				s={34}
				style={{
					left: 402,
					top: 166,
					transform: `translate(-50%,-50%) scale(${plusIn})`,
					opacity: plusIn,
				}}
			/>
			<OnAirBadge
				s={32}
				style={{
					left: 466,
					top: 288,
					transform: `translate(-50%,-50%) scale(${lerp(1.35, 1, onIn)}) rotate(${lerp(-28, -8, onIn)}deg)`,
					opacity: onIn,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					transformOrigin: '360px 238px',
					transform: `scale(${1 + push * 0.04})`,
				}}
			/>
		</>
	);
};

// S6 — Every { } → Everything → glitch → ? → gray braces
const GlitchEverything: React.FC<{f: number}> = ({f}) => {
	const amp = track(
		[
			[7, 8],
			[11, 30],
			[15, 58],
			[19, 98],
			[22, 130],
		],
		f,
	);
	const blur = track(
		[
			[7, 0],
			[13, 0.4],
			[19, 1.2],
			[22, 1.6],
		],
		f,
	);
	const base: React.CSSProperties = {
		...Sans,
		fontSize: 46,
		letterSpacing: -1,
		color: INK,
	};
	const slices = 9;
	return (
		<div style={{position: 'absolute', inset: 0, filter: blur > 0 ? `blur(${blur}px)` : undefined}}>
			<div
				style={{
					...base,
					position: 'absolute',
					left: 350,
					top: 246,
					transform: 'translate(-50%,-50%)',
					opacity: 0.35,
					color: '#8E8E8C',
					marginTop: 3,
				}}
			>
				Everything
			</div>
			{Array.from({length: slices}).map((_, i) => {
				const off = (hash(i * 17.3 + Math.floor(f) * 5.1) - 0.5) * 2 * amp;
				return (
					<div
						key={i}
						style={{
							...base,
							position: 'absolute',
							inset: 0,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							transform: `translateX(${off}px)`,
							clipPath: `inset(${(i * 100) / slices}% 0% ${100 - ((i + 1) * 100) / slices}% 0%)`,
						}}
					>
						Everything
					</div>
				);
			})}
		</div>
	);
};

const AnyScene: React.FC<{f: number}> = ({f}) => {
	const braceIn = ramp(f, 0, 3);
	const close = easeInOut(ramp(f, 3, 9));
	const swap = ramp(f, 9, 13);
	const glitchOut = ramp(f, 27, 30);
	const starIn = ramp(f, 29, 32);
	const blackIn = f >= 33 && f < 39;
	const grayIn = f >= 39;
	return (
		<>
			{f < 33 ? (
				<>
					<div
						style={center(322, 245, {
							...Sans,
							fontSize: 46,
							letterSpacing: -1,
							opacity: Math.min(1, braceIn) * (1 - swap),
							transform: `translate(-50%,-50%) translateY(${(1 - braceIn) * 10}px)`,
						})}
					>
						Every
					</div>
					<div
						style={center(390 - close * 6, 243, {
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: 46,
							color: '#B8B8B6',
							opacity: Math.min(1, braceIn) * (1 - swap),
						})}
					>
						{'{'}
					</div>
					<div
						style={center(452 - close * 6, 243, {
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: 46,
							color: '#B8B8B6',
							opacity: Math.min(1, braceIn) * (1 - swap),
						})}
					>
						{'}'}
					</div>
					{swap > 0 && f < 31 ? (
						<div style={{opacity: swap * (1 - glitchOut)}}>
							<GlitchEverything f={f - 9} />
						</div>
					) : null}
					{starIn > 0 ? (
						<>
							<div
								style={{
									position: 'absolute',
									inset: 0,
									background: '#FBFAF8',
									opacity: Math.min(1, starIn * 1.8),
								}}
							/>
							<StarMark
								s={17 * easeOutBack(Math.min(1, starIn * 1.15))}
								style={{left: 341.5, top: 238.5, opacity: Math.min(1, starIn * 2)}}
							/>
						</>
					) : null}
				</>
			) : null}
			{blackIn ? (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background: '#0B0B0B',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, color: '#fff'}}>?</div>
				</div>
			) : null}
			{grayIn ? (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background: '#9D9D9B',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<div style={{position: 'relative', width: 140, height: 60}}>
						<div
							style={{
								position: 'absolute',
								left: 8,
								top: 4,
								fontFamily: SANS,
								fontWeight: 700,
								fontSize: 46,
								color: '#fff',
							}}
						>
							{'{'}
						</div>
						<div
							style={{
								position: 'absolute',
								right: 8,
								top: 4,
								fontFamily: SANS,
								fontWeight: 700,
								fontSize: 46,
								color: '#fff',
							}}
						>
							{'}'}
						</div>
						<KeyCap
							size={46}
							rx={26}
							ry={8}
							rz={(f - 39) * 7}
							style={{left: 47, top: 7}}
						/>
					</div>
				</div>
			) : null}
		</>
	);
};

// S7 — FL / OW colour settle + keycap drop
const FlowSplitScene: React.FC<{f: number}> = ({f}) => {
	const settle = ramp(f, 5, 13);
	const drop = easeOutBack(ramp(f, 4, 16));
	return (
		<>
			<div style={center(268, 246, {...Sans, fontSize: 88, letterSpacing: -4})}>FL</div>
			<div
				style={center(376, 250, {
					...Sans,
					fontSize: 88,
					letterSpacing: -4,
					color: `rgb(${lerp(173, 20, settle)},${lerp(173, 20, settle)},${lerp(171, 20, settle)})`,
				})}
			>
				OW
			</div>
			<div
				style={{
					position: 'absolute',
					left: 350,
					top: 318,
					transform: `translate(-50%, -50%) translateY(${(1 - drop) * -180}px)`,
				}}
			>
				<KeyCap
					size={52}
					label="f"
					rx={lerp(24, 12, drop)}
					rz={lerp(-30, -6, drop) + Math.sin(f * 0.24) * 3}
				/>
			</div>
		</>
	);
};

// S8 — folder burst, giant words, ghost fade
const RHYTHM_PANELS = [
	{x: 120, y: 140, w: 180, h: 52, ph: 0.4},
	{x: 372, y: 118, w: 140, h: 44, ph: 1.8},
	{x: 236, y: 318, w: 200, h: 56, ph: 3.1},
	{x: 476, y: 342, w: 150, h: 46, ph: 4.6},
];
const GiantScene: React.FC<{f: number}> = ({f}) => {
	const burst = easeOut(ramp(f, 0, 14));
	const fade = ramp(f, 33, 42);
	const tag = ramp(f, 38, 41);
	const folders = Array.from({length: 24}).map((_, i) => {
		const ang = (hash(i * 7.7) * 360 * Math.PI) / 180;
		const dist = 210 + hash(i * 3.3) * 190;
		const x = 350 + Math.cos(ang) * dist * burst + Math.sin(f * 0.1 + i) * 5;
		const y = 246 + Math.sin(ang) * dist * 0.72 * burst + Math.cos(f * 0.12 + i) * 5;
		const w = 54 + hash(i * 5.1) * 52;
		return {x, y, w, rot: (hash(i * 11.3) - 0.5) * 34, d: hash(i * 2.7)};
	});
	return (
		<>
			{folders.map((fd, i) => {
				const app = ramp(f, i * 0.4, i * 0.4 + 3);
				const showTag = i === 3 || i === 11;
				return (
					<div key={i} style={{opacity: app}}>
						<Folder
							w={fd.w}
							style={{
								left: fd.x,
								top: fd.y,
								transform: `translate(-50%,-50%) rotate(${fd.rot + f * fd.d * 0.6}deg)`,
							}}
						/>
						{showTag ? (
							<div
								style={{
									position: 'absolute',
									left: fd.x - 24,
									top: fd.y + fd.w * 0.22,
									width: 48,
									height: 15,
									borderRadius: 8,
									background: '#fff',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontFamily: SANS,
									fontWeight: 600,
									fontSize: 6,
									color: '#3A3A38',
									boxShadow: '0 1px 2px rgba(0,0,0,0.18)',
								}}
							>
								VIEW ALL
							</div>
						) : null}
					</div>
				);
			})}
			{f > 7 && f < 34 ? (
				<div style={{position: 'absolute', inset: 0, opacity: 1 - fade}}>
					<div
						style={{
							...Sans,
							position: 'absolute',
							left: -52 + ramp(f, 7, 20) * 40,
							top: 188,
							fontSize: 172,
							letterSpacing: -10,
							transform: 'translateY(-50%)',
						}}
					>
						RHYTHM
					</div>
					<div
						style={{
							...Sans,
							position: 'absolute',
							left: 26 - ramp(f, 7, 20) * 46,
							top: 330,
							fontSize: 172,
							letterSpacing: -10,
							transform: 'translateY(-50%)',
						}}
					>
						ON LOOP
					</div>
					<div
						style={{
							...Sans,
							position: 'absolute',
							left: -44 + ramp(f, 7, 20) * 40,
							top: 206,
							fontSize: 172,
							letterSpacing: -10,
							color: '#D9D9D7',
							transform: 'translateY(-50%)',
							opacity: 0.5,
						}}
					>
						RHYTHM
					</div>
					{RHYTHM_PANELS.map((p, i) => (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: p.x + Math.sin(f * 0.22 + p.ph) * 26,
								top: p.y,
								width: p.w,
								height: p.h,
								background: '#FCFCFB',
								boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
							}}
						/>
					))}
				</div>
			) : null}
			{tag > 0 ? (
				<div
					style={{
						position: 'absolute',
						left: 350,
						top: 246,
						transform: 'translate(-50%,-50%)',
						background: '#141413',
						color: '#fff',
						fontFamily: SANS,
						fontWeight: 600,
						fontSize: 8,
						letterSpacing: 0.6,
						padding: '8px 16px',
						opacity: tag,
					}}
				>
					RHYTHM · ON LOOP
				</div>
			) : null}
		</>
	);
};

// S9 — "view", tumbling keys, giant letters
const GLYPHS = [
	{x: 96, y: 250, s: 224, gray: true, ph: 0.3, base: -18},
	{x: 266, y: 236, s: 236, gray: false, ph: 1.7, base: 10},
	{x: 448, y: 276, s: 226, gray: false, ph: 3.2, base: -6},
	{x: 618, y: 240, s: 216, gray: true, ph: 4.7, base: 20},
];
const ViewScene: React.FC<{f: number}> = ({f}) => (
	<>
		<div
			style={center(406, 244, {
				fontFamily: SANS,
				fontWeight: 700,
				fontSize: 19,
				opacity: ramp(f, 0, 4),
			})}
		>
			view
		</div>
		<KeyCap
			size={46}
			rx={f * 7}
			rz={-12 + Math.sin(f * 0.35) * 18}
			style={{left: 240, top: 210 + Math.sin(f * 0.1) * 8}}
		/>
		<KeyCap
			size={34}
			rx={-f * 6}
			rz={12 + Math.cos(f * 0.3) * 14}
			style={{left: 302, top: 262 + Math.cos(f * 0.12) * 8}}
		/>
		{GLYPHS.map((g, i) => {
			const inP = easeOutBack(ramp(f, 0.5 + i * 1.5, 8 + i * 1.5));
			if (inP <= 0) return null;
			const fadeOut = 1 - ramp(f, 26, 32);
			if (fadeOut <= 0) return null;
			const rz = g.base + Math.sin(f * 0.14 + g.ph) * 16;
			const x = g.x + Math.sin(f * 0.11 + g.ph) * 34;
			const y = g.y + Math.cos(f * 0.09 + g.ph) * 18 - (1 - fadeOut) * 26;
			const letters = ['W', 'A', 'V', 'E'];
			return (
				<div
					key={i}
					style={center(x, y, {
						...Sans,
						fontSize: g.s,
						letterSpacing: -12,
						color: g.gray ? '#BABAB8' : INK,
						transform: `translate(-50%,-50%) scale(${inP}) rotateZ(${rz}deg)`,
						opacity: Math.min(1, inP) * fadeOut,
						textShadow: g.gray ? undefined : '7px 7px 0 rgba(170,170,168,0.5)',
					})}
				>
					{letters[i]}
				</div>
			);
		})}
	</>
);

// S12 — Every { smiley } → Everything
const SmileyScene: React.FC<{f: number}> = ({f}) => {
	const app = easeOutBack(ramp(f, 4, 9));
	const finish = ramp(f, 10, 12);
	return (
		<>
			<div
				style={center(326, 245, {
					...Sans,
					fontSize: 42,
					opacity: 1 - finish,
				})}
			>
				Every
			</div>
			<div
				style={center(388, 243, {
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 42,
					color: '#B8B8B6',
					opacity: 1 - finish,
				})}
			>
				{'{'}
			</div>
			<div
				style={center(456, 243, {
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 42,
					color: '#B8B8B6',
					opacity: 1 - finish,
				})}
			>
				{'}'}
			</div>
			<Smiley
				s={36}
				style={{
					left: 404,
					top: 225,
					transform: `scale(${app})`,
					opacity: Math.min(1, app) * (1 - finish),
				}}
			/>
			{finish > 0 ? (
				<div
					style={center(350, 246, {
						...Sans,
						fontSize: 46,
						opacity: finish,
						transform: `translate(-50%,-50%) scale(${lerp(0.96, 1, finish)})`,
					})}
				>
					Everything
				</div>
			) : null}
		</>
	);
};

// S13 — "on everyone" + name-chip brick wall
const CHIPS = [
	{name: 'kai', x: 322, y: 212, w: 44},
	{name: 'noa', x: 374, y: 212, w: 52},
	{name: 'ren', x: 296, y: 229, w: 40},
	{name: 'mio', x: 348, y: 228, w: 58},
	{name: 'yuna', x: 414, y: 228, w: 46},
	{name: 'leo', x: 286, y: 245, w: 38},
	{name: 'ada', x: 330, y: 245, w: 50},
	{name: 'jun sol', x: 394, y: 245, w: 60},
	{name: 'sol', x: 314, y: 262, w: 42},
	{name: 'rin', x: 362, y: 262, w: 40},
	{name: 'emi', x: 410, y: 262, w: 44},
	{name: 'noa kai', x: 340, y: 279, w: 58},
];
const OnScene: React.FC<{f: number}> = ({f}) => {
	const push = ramp(f, 2, 8);
	return (
		<>
			<div
				style={center(260, 228, {
					...Serif,
					fontSize: 27,
					opacity: ramp(f, 0, 4),
					transform: 'translate(-50%,-50%) rotate(-5deg)',
				})}
			>
				on
			</div>
			<div
				style={center(352, 256, {
					...Sans,
					fontSize: 52,
					letterSpacing: -1,
					opacity: Math.min(1, push),
					transform: `translate(-50%,-50%) translateX(${(1 - easeOut(push)) * 26}px)`,
				})}
			>
				everyone
			</div>
			{CHIPS.map((c, i) => {
				const app = easeOutBack(ramp(f, 11 + i * 1.3, 17 + i * 1.3));
				if (app <= 0) return null;
				return (
					<BrickChip
						key={c.name}
						name={c.name}
						w={c.w}
						style={{
							left: c.x + 12 + Math.sin(f * 0.25 + i) * 1.2,
							top: c.y - (1 - app) * 40,
							opacity: Math.min(1, app),
						}}
					/>
				);
			})}
			{ramp(f, 24, 27) > 0 ? (
				<WhiteChip
					w={46}
					style={{
						left: 354,
						top: 294,
						opacity: ramp(f, 24, 27),
					}}
				/>
			) : null}
		</>
	);
};

// S14 — end card
const EndCardScene: React.FC<{f: number}> = ({f}) => {
	const app = ramp(f, 0, 4);
	return (
		<>
			<div
				style={center(352, 243, {
					...Sans,
					fontSize: 31,
					opacity: app,
					transform: `translate(-50%,-50%) translateY(${(1 - app) * 8}px)`,
				})}
			>
				flow:
			</div>
			<div
				style={center(353, 268, {
					fontFamily: SANS,
					fontWeight: 400,
					fontSize: 7,
					color: '#454543',
					opacity: ramp(f, 2, 6),
				})}
			>
				kinetic typography study
			</div>
		</>
	);
};

// S15 — small print
const PRINT_LINES = [
	'This is a kinetically-charged typography animation.',
	'Built to obsess over “flow”, “Everything”, “everyone”.',
	'Recreated in Remotion — inspired by @moonyeongboy.',
	'All assets drawn in code.',
];
const PrintScene: React.FC<{f: number}> = ({f}) => (
	<div
		style={{
			position: 'absolute',
			left: 246,
			top: 228,
			width: 330,
			fontFamily: SANS,
			fontWeight: 500,
			fontSize: 7,
			lineHeight: 1.65,
			color: '#2E2E2D',
			opacity: ramp(f, 0, 3),
		}}
	>
		{PRINT_LINES.map((l) => (
			<div key={l}>{l}</div>
		))}
	</div>
);

// S16 — floating key + credits, fade to black
const CreditScene: React.FC<{f: number}> = ({f}) => {
	const c1 = 1 - ramp(f, 17, 20);
	const c2 = ramp(f, 17, 20) - ramp(f, 37, 40);
	const c3 = ramp(f, 37, 40) - ramp(f, 47, 50);
	const black = ramp(f, 47, 49);
	const bob = Math.sin(f * 0.09) * 5;
	return (
		<>
			<KeyCap
				size={50}
				rx={10 + Math.sin(f * 0.1) * 6}
				rz={-8 + Math.sin(f * 0.13) * 7}
				style={{left: 232 + ramp(f, 0, 50) * 26, top: 240 + bob + ramp(f, 0, 50) * 8}}
			/>
			<div
				style={center(356, 318, {
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 7.5,
					color: '#1B1B1A',
					opacity: Math.max(0, c1),
				})}
			>
				no 3D assets — everything drawn in code
			</div>
			<div
				style={center(350, 318, {
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 7.5,
					color: '#1B1B1A',
					opacity: Math.max(0, c2),
				})}
			>
				made with Remotion
			</div>
			<div
				style={center(350, 318, {
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 7.5,
					color: '#1B1B1A',
					opacity: Math.max(0, c3),
				})}
			>
				@flow.kinetic
			</div>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: '#000',
					opacity: black,
				}}
			/>
		</>
	);
};

export type Scene = {start: number; end: number; C: React.FC<{f: number}>};

export const SCENES: Scene[] = [
	{start: 0, end: 30, C: ImScene},
	{start: 30, end: 52, C: FinderScene},
	{start: 52, end: 78, C: EveryThingScene},
	{start: 78, end: 138, C: RingScene},
	{start: 138, end: 171, C: (p) => <LogoScene {...p} />},
	{start: 171, end: 219, C: AnyScene},
	{start: 219, end: 252, C: FlowSplitScene},
	{start: 252, end: 297, C: GiantScene},
	{start: 297, end: 336, C: ViewScene},
	{start: 336, end: 357, C: ImScene},
	{start: 357, end: 390, C: (p) => <LogoScene {...p} alt />},
	{start: 390, end: 408, C: SmileyScene},
	{start: 408, end: 447, C: OnScene},
	{start: 447, end: 468, C: EndCardScene},
	{start: 468, end: 489, C: PrintScene},
	{start: 489, end: 540, C: CreditScene},
];
