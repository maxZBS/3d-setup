import type { SetupValues } from "./setup.type";

export function getSetupValues(state: SetupValues): SetupValues {
  return {
    deskColor: state.deskColor,
    deskMaterial: state.deskMaterial,
    chairColor: state.chairColor,
    chairVariant: state.chairVariant,
    keyboardVariant: state.keyboardVariant,
    keycapColor: state.keycapColor,
    mouseVariant: state.mouseVariant,
    monitorType: state.monitorType,
    pcCaseColor: state.pcCaseColor,
    rgbAccentColor: state.rgbAccentColor,
    rgbBrightness: state.rgbBrightness,
    rgbEffect: state.rgbEffect,
    glowIntensity: state.glowIntensity,
    lightMode: state.lightMode,
    roomLightIntensity: state.roomLightIntensity,
    wallColor: state.wallColor,
    cameraView: state.cameraView,
    autoOrbit: state.autoOrbit,
    showChair: state.showChair,
    showPlant: state.showPlant,
    showHeadphones: state.showHeadphones,
    showCables: state.showCables
  };
}
