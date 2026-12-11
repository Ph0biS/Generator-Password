export function initRotaryKnob(container: HTMLElement): void {
    const dial = container.querySelector<HTMLDivElement>(".rotary-dial");
    const knob = container.querySelector<HTMLDivElement>(".rotary-knob");
    const readout = container.querySelector<HTMLInputElement>(".rotary-readout");
    const range = container.querySelector<HTMLInputElement>(".rotary-range");
    if (dial === null || knob === null || readout === null || range === null) {
        throw new Error("Элементы не инициализированы");
    }
    const min = Number(range.min);
    const max = Number(range.max);
    let activePointer: number | null = null;
    let startY = 0;
    let startValue = 0;
    function calculateAngle(value: number): number {
        const progress = (value - min) / (max - min);
        return -135 + progress * 270;
    }
    const updateValue = (value: number): void => {
        if (!Number.isFinite(value)) return;
        const normalizedValue = Math.min(
            max,
            Math.max(min, Math.round(value))
        );
        readout.valueAsNumber = normalizedValue;
        range.valueAsNumber = normalizedValue;
        const angle = calculateAngle(normalizedValue);
        knob.style.setProperty("--rotation", `${angle}deg`);
    };
    range.addEventListener("input", () => {
        updateValue(range.valueAsNumber);
    });
    readout.addEventListener("input", () => {
        const value = readout.valueAsNumber;
        if (Number.isInteger(value) && value >= min && value <= max) {
            updateValue(value);
        }
    });
    readout.addEventListener("change", () => {
        const value = readout.valueAsNumber;
        updateValue(
            Number.isFinite(value) ? value : range.valueAsNumber
        );
    });
    dial.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || activePointer !== null) return;
        activePointer = event.pointerId;
        startY = event.clientY;
        startValue = range.valueAsNumber;
        dial.setPointerCapture(event.pointerId);
        dial.classList.add("is-dragging");
    });
    dial.addEventListener("pointermove", (event) => {
        if (activePointer !== event.pointerId) return;
        const delta = startY - event.clientY;
        const sensitivity = (max - min) / 200;
        updateValue(startValue + delta * sensitivity);
    });
    const stopDragging = (event: PointerEvent): void => {
        if (activePointer !== event.pointerId) return;
        activePointer = null;
        dial.classList.remove("is-dragging");
        if (dial.hasPointerCapture(event.pointerId)) {
            dial.releasePointerCapture(event.pointerId);
        }
    };
    dial.addEventListener("pointerup", stopDragging);
    dial.addEventListener("pointercancel", stopDragging);
    dial.addEventListener("lostpointercapture", stopDragging);
    updateValue(readout.valueAsNumber);
}