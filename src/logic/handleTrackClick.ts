import { updateTrackSelection } from '../ui/updateTrackSelection';
import type { Track } from '../types/track';
import { resetPathLines } from '../ui/renderPathLines';
import { resetPathResultsList } from '../ui/renderPathResultsList';
import { handleCustomTrackClick, isCustomMode } from './customTraverse';

export function handleTrackClick(
    icon: HTMLImageElement,
    track: Track,
    _selectedIcon: HTMLImageElement | null,
    trackSelected: HTMLElement
): {
    newSelectedIcon: HTMLImageElement | null;
    newSelectedTrack: Track | null;
} {
    if (isCustomMode()) {
        handleCustomTrackClick(track);
        const activeTip = document.querySelector<HTMLImageElement>('.track-icon.iconSelected');
        return { newSelectedIcon: activeTip, newSelectedTrack: track };
    }

    resetPathLines(); // reset draw
    resetPathResultsList(); // reset path list

    const currentSelectedIcon = document.querySelector<HTMLImageElement>('.track-icon.iconSelected');
    if (currentSelectedIcon && currentSelectedIcon !== icon) {
        currentSelectedIcon.classList.remove('iconSelected');
    }

    const isSelected = icon.classList.toggle('iconSelected');
    const newSelectedIcon = isSelected ? icon : null;
    const newSelectedTrack = isSelected ? track : null;

    updateTrackSelection(
        icon,
        newSelectedTrack,
        trackSelected
    );

    return { newSelectedIcon, newSelectedTrack };
}
