// Reactive bridge to the VisualViewport API.
//
// On mobile (notably iOS Safari) `100dvh` does NOT shrink when the soft keyboard
// opens — only the *visual* viewport does. Driving the game container from these
// values pins the terminal to the region actually visible above the keyboard, so
// the focused input is already in view and the browser never scroll-shifts the page.

class ViewportState {
	/** Height of the visible region (excludes the on-screen keyboard). */
	height = $state(0);
	/** How far the visual viewport is offset from the layout viewport top. */
	offsetTop = $state(0);
	/** Full layout-viewport height, for comparison. */
	innerHeight = $state(0);
	/** True when the keyboard (or similar inset) has eaten a meaningful chunk of height. */
	keyboardOpen = $derived(this.innerHeight > 0 && this.height < this.innerHeight * 0.85);

	private started = false;

	/** Begin tracking. Returns a teardown function. Safe to call when SSR'd (no-op). */
	start(): () => void {
		if (typeof window === 'undefined') return () => {};

		const vv = window.visualViewport;
		const sync = () => {
			this.innerHeight = window.innerHeight;
			if (vv) {
				this.height = vv.height;
				this.offsetTop = vv.offsetTop;
			} else {
				this.height = window.innerHeight;
				this.offsetTop = 0;
			}
		};

		sync();
		this.started = true;

		if (vv) {
			vv.addEventListener('resize', sync);
			vv.addEventListener('scroll', sync);
		}
		window.addEventListener('resize', sync);

		return () => {
			if (vv) {
				vv.removeEventListener('resize', sync);
				vv.removeEventListener('scroll', sync);
			}
			window.removeEventListener('resize', sync);
			this.started = false;
		};
	}

	/** Whether the API is available and tracking; consumers fall back to CSS dvh otherwise. */
	get active(): boolean {
		return this.started && this.height > 0;
	}
}

export const viewport = new ViewportState();
