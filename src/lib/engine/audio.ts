class AudioEngine {
	private ctx: AudioContext | null = null;
	private masterGain: GainNode | null = null;
	private ambientGain: GainNode | null = null;
	private musicGain: GainNode | null = null;
	private sfxGain: GainNode | null = null;
	private ambientNodes: AudioNode[] = [];
	private ambientInterval: ReturnType<typeof setInterval> | null = null;
	private musicInterval: ReturnType<typeof setInterval> | null = null;
	private beepInterval: ReturnType<typeof setInterval> | null = null;
	private beepGain: GainNode | null = null;
	private currentMood = 'explore';
	private muted = false;
	private noiseBuffer: AudioBuffer | null = null;
	private reverb: ConvolverNode | null = null;

	get isInitialized() {
		return this.ctx !== null;
	}

	init() {
		if (this.ctx) return;
		try {
			const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
			this.ctx = new Ctx();
		} catch {
			return;
		}

		this.masterGain = this.ctx.createGain();
		this.masterGain.gain.value = 0.6;
		this.masterGain.connect(this.ctx.destination);

		this.reverb = this.ctx.createConvolver();
		this.reverb.buffer = this.makeReverbImpulse(2.5, 2.0);
		const reverbGain = this.ctx.createGain();
		reverbGain.gain.value = 0.3;
		this.reverb.connect(reverbGain);
		reverbGain.connect(this.masterGain);

		this.ambientGain = this.ctx.createGain();
		this.ambientGain.gain.value = 0;
		this.ambientGain.connect(this.masterGain);
		this.ambientGain.connect(this.reverb);

		this.musicGain = this.ctx.createGain();
		this.musicGain.gain.value = 0.15;
		this.musicGain.connect(this.masterGain);

		this.sfxGain = this.ctx.createGain();
		this.sfxGain.gain.value = 0.5;
		this.sfxGain.connect(this.masterGain);
		this.sfxGain.connect(this.reverb);

		this.beepGain = this.ctx.createGain();
		this.beepGain.gain.value = 0;
		this.beepGain.connect(this.masterGain);

		this.noiseBuffer = this.makeNoiseBuffer(2);

		if (this.ctx.state === 'suspended') {
			this.ctx.resume();
		}

		this.setAmbient('cave');
		this.startMusic('explore');
		this.startBeep();
	}

	resume() {
		if (this.ctx?.state === 'suspended') {
			this.ctx.resume();
		}
	}

	setMuted(muted: boolean) {
		this.muted = muted;
		if (this.masterGain && this.ctx) {
			this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
			this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : 0.6, this.ctx.currentTime + 0.3);
		}
	}

	get mutedState() {
		return this.muted;
	}

	private makeNoiseBuffer(seconds: number): AudioBuffer {
		if (!this.ctx) return new AudioBuffer({ length: 1, sampleRate: 22050 });
		const len = this.ctx.sampleRate * seconds;
		const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
		const data = buf.getChannelData(0);
		for (let i = 0; i < len; i++) {
			data[i] = Math.random() * 2 - 1;
		}
		return buf;
	}

	private makeReverbImpulse(duration: number, decay: number): AudioBuffer {
		if (!this.ctx) return new AudioBuffer({ length: 1, sampleRate: 22050 });
		const rate = this.ctx.sampleRate;
		const len = rate * duration;
		const impulse = this.ctx.createBuffer(2, len, rate);
		for (let c = 0; c < 2; c++) {
			const ch = impulse.getChannelData(c);
			for (let i = 0; i < len; i++) {
				ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
			}
		}
		return impulse;
	}

	private clearAmbient() {
		for (const node of this.ambientNodes) {
			try { node.disconnect(); } catch { /* */ }
		}
		this.ambientNodes = [];
		if (this.ambientInterval) {
			clearInterval(this.ambientInterval);
			this.ambientInterval = null;
		}
	}

	setAmbient(type: string) {
		if (!this.ctx || !this.ambientGain || !this.noiseBuffer) return;
		this.clearAmbient();

		if (type === 'cave') {
			const filter = this.ctx.createBiquadFilter();
			filter.type = 'bandpass';
			filter.frequency.value = 200;
			filter.Q.value = 0.5;
			const source = this.ctx.createBufferSource();
			source.buffer = this.noiseBuffer;
			source.loop = true;
			source.connect(filter);
			filter.connect(this.ambientGain);
			source.start();
			this.ambientNodes.push(source, filter);

			this.ambientInterval = setInterval(() => {
				if (!this.ctx || !this.ambientGain || Math.random() > 0.3) return;
				const t = this.ctx.currentTime;
				const osc = this.ctx.createOscillator();
				osc.type = 'sine';
				osc.frequency.value = 400 + Math.random() * 1200;
				const g = this.ctx.createGain();
				g.gain.setValueAtTime(0, t);
				g.gain.linearRampToValueAtTime(0.08, t + 0.01);
				g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
				osc.connect(g);
				g.connect(this.ambientGain);
				if (this.reverb) g.connect(this.reverb);
				osc.start(t);
				osc.stop(t + 0.35);
			}, 2000);
		}

		if (this.ambientGain && this.ctx) {
			this.ambientGain.gain.cancelScheduledValues(this.ctx.currentTime);
			this.ambientGain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 2.0);
		}
	}

	setMood(mood: string) {
		this.currentMood = mood;
		if (this.musicInterval) {
			clearInterval(this.musicInterval);
		}
		this.startMusic(mood);
	}

	private startMusic(mood: string) {
		if (!this.ctx || !this.musicGain) return;
		if (this.musicInterval) {
			clearInterval(this.musicInterval);
		}

		const scales: Record<string, number[]> = {
			explore: [261.63, 329.63, 392.0, 523.25, 392.0, 329.63],
			tension: [220.0, 233.08, 261.63, 277.18, 220.0, 196.0],
			breakthrough: [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63],
			emotional: [293.66, 349.23, 440.0, 349.23, 293.66, 261.63]
		};

		const notes = scales[mood] ?? scales.explore;
		const intervalMs = mood === 'tension' ? 600 : mood === 'breakthrough' ? 300 : 1000;
		let step = 0;

		this.musicInterval = setInterval(() => {
			if (!this.ctx || !this.musicGain) return;
			const t = this.ctx.currentTime;
			const freq = notes[step % notes.length];
			step++;

			const osc = this.ctx.createOscillator();
			osc.type = mood === 'breakthrough' ? 'triangle' : 'sine';
			osc.frequency.value = freq;

			const g = this.ctx.createGain();
			const vol = mood === 'breakthrough' ? 0.08 : mood === 'tension' ? 0.05 : 0.04;
			g.gain.setValueAtTime(0, t);
			g.gain.linearRampToValueAtTime(vol, t + 0.05);
			g.gain.exponentialRampToValueAtTime(0.0001, t + (intervalMs / 1000) * 1.5);

			osc.connect(g);
			g.connect(this.musicGain);
			osc.start(t);
			osc.stop(t + (intervalMs / 1000) * 2);
		}, intervalMs);
	}

	playSfx(name: string) {
		if (!this.ctx || !this.sfxGain) return;

		switch (name) {
			case 'pickup':
				this.playPluck(880, 0.15, 'triangle');
				break;
			case 'bridge_creak':
				this.playNoiseSweep(100, 400, 0.8, 0.15);
				break;
			case 'egg_crack':
				this.playNoiseBurst(0.05, 0.3);
				setTimeout(() => this.playChord([261.63, 329.63, 392.0, 523.25], 2.0, 'triangle'), 80);
				break;
		case 'fail':
			this.playDescending(440, 110, 0.5, 'sine', 0.15);
			break;
		case 'transition':
			this.playAscending(220, 660, 0.6, 'sine', 0.12);
			break;
		case 'water_drip':
			this.playPluck(600 + Math.random() * 400, 0.12, 'sine');
			break;
		}
	}

	startBeep() {
		if (this.beepInterval) return;
		this.beepInterval = setInterval(() => {
			this.playBeepPulse();
		}, 3000);
	}

	stopBeep() {
		if (this.beepInterval) {
			clearInterval(this.beepInterval);
			this.beepInterval = null;
		}
	}

	setBeepVolume(vol: number) {
		if (this.beepGain && this.ctx) {
			this.beepGain.gain.cancelScheduledValues(this.ctx.currentTime);
			this.beepGain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.5);
		}
	}

	private playBeepPulse() {
		if (!this.ctx || !this.beepGain) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		osc.type = 'sine';
		osc.frequency.value = 800;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(0, t);
		g.gain.linearRampToValueAtTime(0.15, t + 0.01);
		g.gain.setValueAtTime(0.15, t + 0.08);
		g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
		osc.connect(g);
		g.connect(this.beepGain);
		osc.start(t);
		osc.stop(t + 0.2);
	}

	private playPluck(freq: number, duration: number, type: OscillatorType) {
		if (!this.ctx || !this.sfxGain) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		osc.type = type;
		osc.frequency.value = freq;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(0, t);
		g.gain.linearRampToValueAtTime(0.3, t + 0.01);
		g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
		osc.connect(g);
		g.connect(this.sfxGain);
		osc.start(t);
		osc.stop(t + duration);
	}

	private playNoiseSweep(fromFreq: number, toFreq: number, duration: number, vol: number) {
		if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
		const t = this.ctx.currentTime;
		const source = this.ctx.createBufferSource();
		source.buffer = this.noiseBuffer;
		source.loop = true;
		const filter = this.ctx.createBiquadFilter();
		filter.type = 'bandpass';
		filter.frequency.setValueAtTime(fromFreq, t);
		filter.frequency.linearRampToValueAtTime(toFreq, t + duration * 0.5);
		filter.frequency.linearRampToValueAtTime(fromFreq * 0.5, t + duration);
		filter.Q.value = 3;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(0, t);
		g.gain.linearRampToValueAtTime(vol, t + 0.05);
		g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
		source.connect(filter);
		filter.connect(g);
		g.connect(this.sfxGain);
		source.start(t);
		source.stop(t + duration);
	}

	private playNoiseBurst(duration: number, vol: number) {
		if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
		const t = this.ctx.currentTime;
		const source = this.ctx.createBufferSource();
		source.buffer = this.noiseBuffer;
		const filter = this.ctx.createBiquadFilter();
		filter.type = 'highpass';
		filter.frequency.value = 1000;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(vol, t);
		g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
		source.connect(filter);
		filter.connect(g);
		g.connect(this.sfxGain);
		source.start(t);
		source.stop(t + duration);
	}

	private playChord(freqs: number[], duration: number, type: OscillatorType) {
		for (const freq of freqs) {
			if (!this.ctx || !this.sfxGain) return;
			const t = this.ctx.currentTime;
			const osc = this.ctx.createOscillator();
			osc.type = type;
			osc.frequency.value = freq;
			const g = this.ctx.createGain();
			g.gain.setValueAtTime(0, t);
			g.gain.linearRampToValueAtTime(0.12, t + 0.3);
			g.gain.linearRampToValueAtTime(0.08, t + duration * 0.5);
			g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
			osc.connect(g);
			g.connect(this.sfxGain);
			if (this.reverb) g.connect(this.reverb);
			osc.start(t);
			osc.stop(t + duration);
		}
	}

	private playDescending(fromFreq: number, toFreq: number, duration: number, type: OscillatorType, vol: number) {
		if (!this.ctx || !this.sfxGain) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		osc.type = type;
		osc.frequency.setValueAtTime(fromFreq, t);
		osc.frequency.exponentialRampToValueAtTime(toFreq, t + duration);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(vol, t);
		g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
		osc.connect(g);
		g.connect(this.sfxGain);
		osc.start(t);
		osc.stop(t + duration);
	}

	private playAscending(fromFreq: number, toFreq: number, duration: number, type: OscillatorType, vol: number) {
		if (!this.ctx || !this.sfxGain) return;
		const t = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		osc.type = type;
		osc.frequency.setValueAtTime(fromFreq, t);
		osc.frequency.linearRampToValueAtTime(toFreq, t + duration);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(0, t);
		g.gain.linearRampToValueAtTime(vol, t + 0.1);
		g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
		osc.connect(g);
		g.connect(this.sfxGain);
		osc.start(t);
		osc.stop(t + duration);
	}

	stopAll() {
		this.clearAmbient();
		this.stopBeep();
		if (this.musicInterval) {
			clearInterval(this.musicInterval);
			this.musicInterval = null;
		}
	}
}

export const audioEngine = new AudioEngine();
