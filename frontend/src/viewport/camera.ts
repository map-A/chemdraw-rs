/**
 * ChemDraw-RS Viewport Camera & Coordinate Math
 * Aligned with GPUI CAD viewport engine (chem-bridge/chemdraw-gpui/src/viewport).
 */

export interface CameraState {
  zoom: number;
  panX: number;
  panY: number;
}

export function screenToWorld(
  screenX: number,
  screenY: number,
  camera: CameraState
): [number, number] {
  const worldX = (screenX - camera.panX) / camera.zoom;
  const worldY = (screenY - camera.panY) / camera.zoom;
  return [worldX, worldY];
}

export function worldToScreen(
  worldX: number,
  worldY: number,
  camera: CameraState
): [number, number] {
  const screenX = worldX * camera.zoom + camera.panX;
  const screenY = worldY * camera.zoom + camera.panY;
  return [screenX, screenY];
}

export function zoomAtScreenPoint(
  currentCamera: CameraState,
  screenPoint: [number, number],
  factor: number,
  minZoom = 0.1,
  maxZoom = 10.0
): CameraState {
  const newZoom = Math.max(minZoom, Math.min(maxZoom, currentCamera.zoom * factor));
  if (Math.abs(newZoom - currentCamera.zoom) < 1e-6) {
    return currentCamera;
  }

  // Preserve the world coordinate under the mouse cursor
  const [worldX, worldY] = screenToWorld(screenPoint[0], screenPoint[1], currentCamera);
  const newPanX = screenPoint[0] - worldX * newZoom;
  const newPanY = screenPoint[1] - worldY * newZoom;

  return {
    zoom: newZoom,
    panX: newPanX,
    panY: newPanY,
  };
}

export function panCamera(currentCamera: CameraState, deltaX: number, deltaY: number): CameraState {
  return {
    ...currentCamera,
    panX: currentCamera.panX + deltaX,
    panY: currentCamera.panY + deltaY,
  };
}
