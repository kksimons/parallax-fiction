export interface SensorCapabilities {
	hasGyro: boolean;
	hasTouch: boolean;
	needsGyroPermission: boolean;
	hasCanvas: boolean;
	reducedMotion: boolean;
}

export type InteractionLevel = 'sensor' | 'visual' | 'text';

export function detectSensors(): SensorCapabilities {
	if (typeof window === 'undefined') {
		return {
			hasGyro: false,
			hasTouch: false,
			needsGyroPermission: false,
			hasCanvas: false,
			reducedMotion: false
		};
	}
	const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
	const hasGyro = 'DeviceOrientationEvent' in window;
	const ctor = window.DeviceOrientationEvent as unknown as {
		requestPermission?: () => Promise<string>;
	};
	const needsGyroPermission = typeof ctor.requestPermission === 'function';
	const hasCanvas = !!document.createElement('canvas').getContext;
	const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
	return { hasGyro, hasTouch, needsGyroPermission, hasCanvas, reducedMotion };
}

export function getInteractionLevel(caps: SensorCapabilities): InteractionLevel {
	if (!caps.hasCanvas || caps.reducedMotion) return 'text';
	if (caps.hasGyro) return 'sensor';
	return 'visual';
}

export async function requestGyroPermission(): Promise<boolean> {
	try {
		const ctor = window.DeviceOrientationEvent as unknown as {
			requestPermission?: () => Promise<string>;
		};
		if (typeof ctor.requestPermission === 'function') {
			const result = await ctor.requestPermission();
			return result === 'granted';
		}
		return true;
	} catch {
		return false;
	}
}

export function clamp(value: number, min: number, max: number): number {
	return Math.max(min, Math.min(max, value));
}
