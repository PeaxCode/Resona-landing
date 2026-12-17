import type { Mix, Mode } from '@/lib/content';

/**
 * A small generative sketch of the Resona engine, built on the Web Audio API.
 * Four buses (rhythm, pad, melody, plus a noise bed) are shaped by the same four
 * stem levels the Mood Pad produces. It is a preview, not the app's real stems.
 */

const mtof = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

type ModeSettings = {
    bpm: number;
    chords: number[][];
    scale: number[];
    noiseLevel: number;
    swellDepth: number;
    melodyChance: number;
    hats: boolean;
};

const SETTINGS: Record<Mode, ModeSettings> = {
    focus: {
        bpm: 84,
        chords: [
            [50, 57, 60, 65],
            [46, 53, 57, 62],
            [43, 50, 57, 62],
            [45, 52, 57, 60],
        ],
        scale: [62, 65, 67, 69, 72, 74, 77],
        noiseLevel: 0.05,
        swellDepth: 0,
        melodyChance: 0.34,
        hats: true,
    },
    relax: {
        bpm: 54,
        chords: [
            [41, 48, 52, 57],
            [38, 45, 53, 57],
            [36, 43, 52, 55],
            [43, 50, 55, 59],
        ],
        scale: [65, 67, 69, 72, 74, 77],
        noiseLevel: 0.1,
        swellDepth: 0.45,
        melodyChance: 0.2,
        hats: false,
    },
};

type Voice = { oscillators: OscillatorNode[] };

export class SoundEngine {
    private ctx: AudioContext | null = null;
    private master!: GainNode;
    private tone!: BiquadFilterNode;
    private padFilter!: BiquadFilterNode;
    private padBus!: GainNode;
    private rhythmBus!: GainNode;
    private melodyBus!: GainNode;
    private melodyIn!: GainNode;
    private noiseBus!: GainNode;
    private swellDepth!: GainNode;
    private hatBuffer!: AudioBuffer;
    private voices: Voice[] = [];
    private analyser: AnalyserNode | null = null;
    private levelData: Uint8Array<ArrayBuffer> | null = null;

    private timer: ReturnType<typeof setInterval> | null = null;
    private stopTimer: ReturnType<typeof setTimeout> | null = null;
    private nextStepTime = 0;
    private step = 0;
    private chordIndex = 0;

    private mode: Mode = 'focus';
    private mix: Mix = { rhythm: 0.5, pad: 0.7, melody: 0.3, brightness: 0.5 };
    private volume = 0.75;
    private running = false;

    static isSupported() {
        return typeof window !== 'undefined' && ('AudioContext' in window || 'webkitAudioContext' in window);
    }

    async start(mode: Mode, mix: Mix) {
        if (!this.ctx) this.build();
        const ctx = this.ctx!;
        if (this.stopTimer) {
            clearTimeout(this.stopTimer);
            this.stopTimer = null;
        }

        this.mode = mode;
        this.mix = mix;
        await ctx.resume();

        this.applyModeNodes();
        this.applyMix(true);
        this.applyChord(ctx.currentTime, true);

        const now = ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(this.master.gain.value, now);
        this.master.gain.linearRampToValueAtTime(this.volume * 0.55, now + 1.6);

        if (!this.timer) {
            this.nextStepTime = now + 0.08;
            this.timer = setInterval(() => this.schedule(), 25);
        }
        this.running = true;
    }

    stop() {
        if (!this.ctx || !this.running) return;
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(this.master.gain.value, now);
        this.master.gain.linearRampToValueAtTime(0, now + 0.7);
        this.running = false;

        this.stopTimer = setTimeout(() => {
            if (this.timer) clearInterval(this.timer);
            this.timer = null;
            void this.ctx?.suspend();
        }, 800);
    }

    dispose() {
        if (this.timer) clearInterval(this.timer);
        if (this.stopTimer) clearTimeout(this.stopTimer);
        void this.ctx?.close();
        this.ctx = null;
    }

    setMode(mode: Mode) {
        if (mode === this.mode) return;
        this.mode = mode;
        if (!this.ctx) return;
        this.chordIndex = 0;
        this.applyModeNodes();
        this.applyChord(this.ctx.currentTime, false);
        this.applyMix(false);
    }

    setMix(mix: Mix) {
        this.mix = mix;
        if (this.ctx) this.applyMix(false);
    }

    setVolume(volume: number) {
        this.volume = volume;
        if (!this.ctx || !this.running) return;
        this.master.gain.setTargetAtTime(volume * 0.55, this.ctx.currentTime, 0.08);
    }

    /** Rough loudness, 0 to 1, for visuals. */
    getLevel() {
        if (!this.analyser || !this.levelData || !this.running) return 0;
        this.analyser.getByteTimeDomainData(this.levelData);
        let sum = 0;
        for (let i = 0; i < this.levelData.length; i += 1) {
            const v = (this.levelData[i] - 128) / 128;
            sum += v * v;
        }
        return Math.min(1, Math.sqrt(sum / this.levelData.length) * 4);
    }

    // ---------------------------------------------------------------- graph

    private build() {
        const Ctor =
            window.AudioContext ??
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctor();
        this.ctx = ctx;

        this.master = ctx.createGain();
        this.master.gain.value = 0;

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -18;
        compressor.ratio.value = 3;

        this.tone = ctx.createBiquadFilter();
        this.tone.type = 'lowpass';
        this.tone.Q.value = 0.4;

        this.analyser = ctx.createAnalyser();
        this.analyser.fftSize = 512;
        this.levelData = new Uint8Array(new ArrayBuffer(this.analyser.fftSize));

        this.tone.connect(compressor);
        compressor.connect(this.master);
        this.master.connect(this.analyser);
        this.analyser.connect(ctx.destination);

        // Pad: four voices, two detuned oscillators each, through a slowly breathing low-pass.
        this.padBus = ctx.createGain();
        this.padBus.connect(this.tone);
        this.padFilter = ctx.createBiquadFilter();
        this.padFilter.type = 'lowpass';
        this.padFilter.Q.value = 0.6;
        this.padFilter.connect(this.padBus);

        const padLfo = ctx.createOscillator();
        padLfo.frequency.value = 0.05;
        const padLfoDepth = ctx.createGain();
        padLfoDepth.gain.value = 260;
        padLfo.connect(padLfoDepth);
        padLfoDepth.connect(this.padFilter.frequency);
        padLfo.start();

        for (let i = 0; i < 4; i += 1) {
            const voiceGain = ctx.createGain();
            voiceGain.gain.value = 0.055;
            voiceGain.connect(this.padFilter);
            const oscillators = [-7, 7].map((detune, index) => {
                const osc = ctx.createOscillator();
                osc.type = index === 0 ? 'sawtooth' : 'triangle';
                osc.detune.value = detune;
                osc.connect(voiceGain);
                osc.start();
                return osc;
            });
            this.voices.push({ oscillators });
        }

        // Noise bed: brown noise, low-passed. In Relax mode a slow LFO turns it into rolling swells.
        this.noiseBus = ctx.createGain();
        this.noiseBus.connect(this.tone);
        const swell = ctx.createGain();
        swell.gain.value = 0.6;
        swell.connect(this.noiseBus);
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 650;
        noiseFilter.connect(swell);

        const noise = ctx.createBufferSource();
        noise.buffer = this.makeBrownNoise(6);
        noise.loop = true;
        noise.connect(noiseFilter);
        noise.start();

        const swellLfo = ctx.createOscillator();
        swellLfo.frequency.value = 0.075;
        this.swellDepth = ctx.createGain();
        this.swellDepth.gain.value = 0;
        swellLfo.connect(this.swellDepth);
        this.swellDepth.connect(swell.gain);
        swellLfo.start();

        // Rhythm bus.
        this.rhythmBus = ctx.createGain();
        this.rhythmBus.connect(this.tone);
        this.hatBuffer = this.makeWhiteNoise(0.12);

        // Melody bus with a soft feedback delay.
        this.melodyBus = ctx.createGain();
        this.melodyBus.connect(this.tone);
        this.melodyIn = ctx.createGain();
        this.melodyIn.connect(this.melodyBus);
        const delay = ctx.createDelay(2);
        delay.delayTime.value = 0.42;
        const feedback = ctx.createGain();
        feedback.gain.value = 0.38;
        const delayTone = ctx.createBiquadFilter();
        delayTone.type = 'lowpass';
        delayTone.frequency.value = 2200;
        const wet = ctx.createGain();
        wet.gain.value = 0.45;
        this.melodyIn.connect(delay);
        delay.connect(delayTone);
        delayTone.connect(feedback);
        feedback.connect(delay);
        delayTone.connect(wet);
        wet.connect(this.melodyBus);
    }

    private makeBrownNoise(seconds: number) {
        const ctx = this.ctx!;
        const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < data.length; i += 1) {
            const white = Math.random() * 2 - 1;
            last = (last + 0.02 * white) / 1.02;
            data[i] = last * 3.2;
        }
        return buffer;
    }

    private makeWhiteNoise(seconds: number) {
        const ctx = this.ctx!;
        const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
        return buffer;
    }

    // ---------------------------------------------------------------- params

    private applyModeNodes() {
        if (!this.ctx) return;
        this.swellDepth.gain.setTargetAtTime(SETTINGS[this.mode].swellDepth, this.ctx.currentTime, 0.8);
    }

    private applyMix(immediate: boolean) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const k = immediate ? 0.01 : 0.22;
        const { rhythm, pad, melody, brightness } = this.mix;
        const settings = SETTINGS[this.mode];

        this.padBus.gain.setTargetAtTime(0.12 + pad * 0.88, t, k);
        this.rhythmBus.gain.setTargetAtTime(rhythm, t, k);
        this.melodyBus.gain.setTargetAtTime(0.05 + melody * 0.95, t, k);
        this.noiseBus.gain.setTargetAtTime(settings.noiseLevel * (1.25 - brightness * 0.5), t, k);
        this.tone.frequency.setTargetAtTime(380 * Math.pow(2, brightness * 4.2), t, k);
        this.padFilter.frequency.setTargetAtTime(480 + brightness * 1500, t, k);
    }

    private applyChord(time: number, immediate: boolean) {
        const chords = SETTINGS[this.mode].chords;
        const chord = chords[this.chordIndex % chords.length];
        this.voices.forEach((voice, index) => {
            voice.oscillators.forEach((osc) => {
                osc.frequency.setTargetAtTime(mtof(chord[index]), time, immediate ? 0.005 : 0.9);
            });
        });
    }

    // ---------------------------------------------------------------- sequencer

    private schedule() {
        if (!this.ctx) return;
        const settings = SETTINGS[this.mode];
        const stepLength = 60 / settings.bpm / 2; // eighth notes
        while (this.nextStepTime < this.ctx.currentTime + 0.12) {
            this.playStep(this.step, this.nextStepTime, settings);
            this.nextStepTime += stepLength;
            this.step += 1;
        }
    }

    private playStep(step: number, time: number, settings: ModeSettings) {
        const inBar = step % 8;

        if (step > 0 && step % 32 === 0) {
            this.chordIndex += 1;
            this.applyChord(time, false);
        }

        if (this.mix.rhythm > 0.02) {
            if (this.mode === 'focus') {
                if (inBar === 0 || inBar === 4) this.kick(time, inBar === 0 ? 0.9 : 0.7, false);
                if (settings.hats && inBar % 2 === 1) this.hat(time, inBar === 3 || inBar === 7 ? 1 : 0.6);
            } else if (inBar === 0) {
                this.kick(time, 0.55, true);
            } else if (inBar === 2) {
                this.kick(time, 0.3, true);
            }
        }

        const onBeat = this.mode === 'relax' ? inBar % 2 === 0 : true;
        if (onBeat && Math.random() < settings.melodyChance * (0.25 + this.mix.melody)) {
            const note = settings.scale[Math.floor(Math.random() * settings.scale.length)];
            this.pluck(time, note, 0.55 + Math.random() * 0.45);
        }
    }

    private kick(time: number, velocity: number, soft: boolean) {
        const ctx = this.ctx!;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(soft ? 82 : 118, time);
        osc.frequency.exponentialRampToValueAtTime(soft ? 38 : 46, time + (soft ? 0.3 : 0.16));
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(velocity * (soft ? 0.5 : 0.75), time + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + (soft ? 0.7 : 0.38));
        osc.connect(gain);
        gain.connect(this.rhythmBus);
        osc.start(time);
        osc.stop(time + 0.8);
    }

    private hat(time: number, velocity: number) {
        const ctx = this.ctx!;
        const src = ctx.createBufferSource();
        src.buffer = this.hatBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 7000;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.09 * velocity, time + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.rhythmBus);
        src.start(time);
        src.stop(time + 0.12);
    }

    private pluck(time: number, midi: number, velocity: number) {
        const ctx = this.ctx!;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.16 * velocity, time + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.4);
        gain.connect(this.melodyIn);

        const body = ctx.createOscillator();
        body.type = 'triangle';
        body.frequency.value = mtof(midi);
        body.connect(gain);

        const shimmer = ctx.createOscillator();
        const shimmerGain = ctx.createGain();
        shimmer.type = 'sine';
        shimmer.frequency.value = mtof(midi + 12);
        shimmerGain.gain.value = 0.25;
        shimmer.connect(shimmerGain);
        shimmerGain.connect(gain);

        body.start(time);
        shimmer.start(time);
        body.stop(time + 2.5);
        shimmer.stop(time + 2.5);
    }
}
