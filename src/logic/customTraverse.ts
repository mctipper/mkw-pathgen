import { getTrack } from '../stores/TrackMapStore';
import { setSelectedTrack } from '../stores/SelectedTrackStore';
import { generateRaceName, getCustomRaceThresholdKey } from '../stores/RaceNameStore';
import { getAllTrackIcons } from '../ui/getAllTrackIcons';
import { renderPathLines, resetPathLines } from '../ui/renderPathLines';
import { renderPathResultsList, resetPathResultsList } from '../ui/renderPathResultsList';
import { disableGenerateButton } from '../ui/toggleGenerateButton';
import type { Track } from '../types/track';

const MAX_CUSTOM_RACES = 256;
const MAX_CUSTOM_PATH_LENGTH = MAX_CUSTOM_RACES + 1;

let customPath: string[] = [];
let lastThresholdKey: string | null = null;
let lastRaceTitle: string | null = null;
let pulseStartTime: CSSNumberish | null = null;

export function isCustomMode(): boolean {
    const pathModeSelect = document.querySelector<HTMLSelectElement>('.path-options-dropdown');
    return pathModeSelect?.value === 'custom';
}

function isEndWithSelected(): boolean {
    const selectedTrackEndCheck = document.querySelector<HTMLInputElement>('.selected-track-end');
    return selectedTrackEndCheck?.checked ?? false;
}

export function updateCustomControlsState(): void {
    const controlsBar = document.querySelector<HTMLElement>('.custom-controls');
    const backButton = document.querySelector<HTMLButtonElement>('.custom-back-button');
    const clearButton = document.querySelector<HTMLButtonElement>('.custom-clear-button');
    const doneButton = document.querySelector<HTMLButtonElement>('.custom-done-button');

    const inCustomMode = isCustomMode();
    if (controlsBar) {
        controlsBar.hidden = !inCustomMode;
    }

    const hasPath = customPath.length > 0;
    if (backButton) {
        backButton.disabled = !hasPath;
    }
    if (clearButton) {
        clearButton.disabled = !hasPath;
    }
    if (doneButton) {
        doneButton.disabled = customPath.length < 2;
    }
}

function updateSelectedTrackDisplay(track: Track | null): void {
    const trackSelectedEl = document.querySelector<HTMLElement>('.selected-track-text');
    if (trackSelectedEl) {
        trackSelectedEl.textContent = track ? track.names.en_gb : 'Select a track!';
        trackSelectedEl.classList.toggle('track-selected-title-text', !!track);
    }
    setSelectedTrack(track);
}

function updateMapIconsForCustomPath(): void {
    const iconsLayer = document.querySelector<HTMLElement>('.track-icons-layer');
    const allIcons = getAllTrackIcons();
    if (customPath.length === 0) {
        pulseStartTime = null;
        iconsLayer?.classList.remove('custom-mode');
        allIcons.forEach((icon) => {
            icon.classList.remove('iconSelected', 'iconNotSelected', 'iconOptionPulse', 'path');
        });
        return;
    }

    iconsLayer?.classList.add('custom-mode');

    const endWithSelected = isEndWithSelected();
    const tipId = endWithSelected ? customPath[0] : customPath[customPath.length - 1];
    const tipTrack = getTrack(tipId);

    const validNextIds = customPath.length >= MAX_CUSTOM_PATH_LENGTH
        ? new Set<string>()
        : new Set((endWithSelected ? tipTrack.parents : tipTrack.children).filter((id) => id !== tipId));

    if (validNextIds.size === 0) {
        pulseStartTime = null;
    } else if (pulseStartTime === null) {
        pulseStartTime = document.timeline?.currentTime ?? 0;
    }

    allIcons.forEach((icon) => {
        icon.classList.remove('path');
        if (icon.id === tipId) {
            icon.classList.add('iconSelected');
            icon.classList.remove('iconNotSelected', 'iconOptionPulse');
        } else if (validNextIds.has(icon.id)) {
            const wasPulsing = icon.classList.contains('iconOptionPulse');
            icon.classList.add('iconOptionPulse');
            icon.classList.remove('iconSelected', 'iconNotSelected');
            if (!wasPulsing && pulseStartTime !== null) {
                icon.getAnimations().forEach((anim) => {
                    anim.startTime = pulseStartTime;
                });
            }
        } else {
            icon.classList.add('iconNotSelected');
            icon.classList.remove('iconSelected', 'iconOptionPulse');
        }
    });
}

function syncCustomResultsAndLines(): void {
    const races = Math.max(0, customPath.length - 1);
    if (races === 0) {
        lastThresholdKey = null;
        lastRaceTitle = null;
        resetPathResultsList();
        resetPathLines();
        return;
    }

    const thresholdKey = getCustomRaceThresholdKey(races);
    if (thresholdKey !== lastThresholdKey) {
        lastThresholdKey = thresholdKey;
        lastRaceTitle = generateRaceName(thresholdKey);
    }

    renderPathResultsList('custom', customPath, lastRaceTitle!);
    renderPathLines(customPath, { animate: false, applyPathClass: false });
}

export function handleCustomTrackClick(track: Track): void {
    disableGenerateButton();

    if (customPath.length === 0) {
        customPath = [track.id];
        updateSelectedTrackDisplay(track);
        updateMapIconsForCustomPath();
        syncCustomResultsAndLines();
        updateCustomControlsState();
        return;
    }

    if (customPath.length >= MAX_CUSTOM_PATH_LENGTH) {
        return;
    }

    const endWithSelected = isEndWithSelected();
    const tipId = endWithSelected ? customPath[0] : customPath[customPath.length - 1];
    if (track.id === tipId) {
        return;
    }

    const tipTrack = getTrack(tipId);
    const validLinks = endWithSelected ? tipTrack.parents : tipTrack.children;
    if (!validLinks.includes(track.id)) {
        return;
    }

    if (endWithSelected) {
        customPath.unshift(track.id);
    } else {
        customPath.push(track.id);
    }

    updateMapIconsForCustomPath();
    syncCustomResultsAndLines();
    updateCustomControlsState();
}

export function handleCustomBack(): void {
    if (customPath.length === 0) return;

    if (customPath.length === 1) {
        resetCustomTraversal();
        return;
    }

    if (isEndWithSelected()) {
        customPath.shift();
    } else {
        customPath.pop();
    }

    updateMapIconsForCustomPath();
    syncCustomResultsAndLines();
    updateCustomControlsState();
}

export function handleCustomDone(): void {
    if (customPath.length < 2) return;

    pulseStartTime = null;
    const iconsLayer = document.querySelector<HTMLElement>('.track-icons-layer');
    iconsLayer?.classList.remove('custom-mode');

    const anchorId = isEndWithSelected() ? customPath[customPath.length - 1] : customPath[0];
    getAllTrackIcons().forEach((icon) => {
        icon.classList.remove('iconOptionPulse');
        if (icon.id === anchorId) {
            icon.classList.add('iconSelected');
            icon.classList.remove('iconNotSelected');
        } else {
            icon.classList.add('iconNotSelected');
            icon.classList.remove('iconSelected');
        }
    });

    renderPathLines(customPath);
}

export function resetCustomTraversal(): void {
    customPath = [];
    lastThresholdKey = null;
    lastRaceTitle = null;
    pulseStartTime = null;

    document.querySelector<HTMLElement>('.track-icons-layer')?.classList.remove('custom-mode');
    updateSelectedTrackDisplay(null);
    getAllTrackIcons().forEach((icon) => {
        icon.classList.remove('iconSelected', 'iconNotSelected', 'iconOptionPulse', 'path');
    });
    resetPathLines();
    resetPathResultsList();
    disableGenerateButton();
    updateCustomControlsState();
}
