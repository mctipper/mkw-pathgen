import { getAllTrackIcons } from "./getAllTrackIcons";
import { updateIconPosition } from "./renderTrackIcons";

export function syncElementToImage(
    element: HTMLElement,
    image: HTMLImageElement
) {
    requestAnimationFrame(() => {
        const imageRect = image.getBoundingClientRect();
        const containerRect = (element.offsetParent as HTMLElement | null)?.getBoundingClientRect()
            ?? element.parentElement?.getBoundingClientRect();

        element.style.width = `${imageRect.width}px`;
        element.style.height = `${imageRect.height}px`;

        if (containerRect) {
            element.style.left = `${imageRect.left - containerRect.left}px`;
            element.style.top = `${imageRect.top - containerRect.top}px`;
        } else {
            element.style.left = `${imageRect.left + window.scrollX}px`;
            element.style.top = `${imageRect.top + window.scrollY}px`;
        }
    });
}


export function syncIconsToImage(
    image: HTMLImageElement,
) {
    const scaleX = image.offsetWidth / image.naturalWidth;
    const scaleY = image.offsetHeight / image.naturalHeight;
    const iconSize = image.height / 8;
    const halfSize = iconSize / 2;

    // if icons already exist, just move them rather than re-render
    let currentIcons = getAllTrackIcons();

    if (currentIcons.length > 0) {
        for (let icon of currentIcons) {
            updateIconPosition(icon, iconSize, halfSize, scaleX, scaleY);
        }
        return;
    }
}