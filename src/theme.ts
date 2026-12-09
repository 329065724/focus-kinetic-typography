export const W = 702;
export const H = 494;
export const FPS = 30;
export const FRAMES = 540;

export const INK = '#141414';
export const PAPER = '#F6F6F4';
export const GRAY = '#9C9C9A';
export const BLUE = '#2E8FE0';
export const PILL_BLUE = '#74C7F3';
export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
export const SERIF = '"Times New Roman", "Liberation Serif", Georgia, serif';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutBack = (t: number) => {
	const c1 = 1.70158;
	const c3 = c1 + 1;
	return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));

export const hash = (n: number) => {
	const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return s - Math.floor(s);
};

export const track = (points: Array<[number, number]>, f: number) => {
	if (f <= points[0][0]) return points[0][1];
	for (let i = 1; i < points.length; i++) {
		const [f1, v1] = points[i];
		if (f <= f1) {
			const [f0, v0] = points[i - 1];
			return lerp(v0, v1, (f - f0) / (f1 - f0));
		}
	}
	return points[points.length - 1][1];
};
