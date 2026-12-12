import { resetCustomTraversal, updateCustomControlsState } from './customTraverse';
import { disableGenerateButton } from '../ui/toggleGenerateButton';

let previousPathMode: string | null = null;

export function updateSingleTrackCheckboxState(pathModeValue: string, includeSingleTrackCheck: HTMLInputElement) {
    const isVSMode = pathModeValue.startsWith('vs');
    includeSingleTrackCheck.disabled = !isVSMode;
    if (!isVSMode) includeSingleTrackCheck.checked = false;
}

export function initPathModeState(pathModeValue: string, includeSingleTrackCheck: HTMLInputElement) {
    previousPathMode = pathModeValue;
    updateSingleTrackCheckboxState(pathModeValue, includeSingleTrackCheck);
    updateCustomControlsState();
    if (pathModeValue === 'custom') {
        disableGenerateButton();
    }
}

export function handlePathModeChange(pathModeValue: string, includeSingleTrackCheck: HTMLInputElement) {
    updateSingleTrackCheckboxState(pathModeValue, includeSingleTrackCheck);

    if (previousPathMode === 'custom' || pathModeValue === 'custom') {
        resetCustomTraversal();
    } else {
        updateCustomControlsState();
    }

    if (pathModeValue === 'custom') {
        disableGenerateButton();
    }

    previousPathMode = pathModeValue;
}
