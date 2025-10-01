export function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl") ||
      canvas.getContext("webgl2") ||
      canvas.getContext("experimental-webgl");
    return !!context;
  } catch (e) {
    return false;
  }
}

export function getWebGLErrorMessage(): string {
  if (typeof window === "undefined") {
    return "Server-side rendering detected";
  }

  if (!isWebGLSupported()) {
    return "WebGL is not supported in your browser. Please try using a modern browser with hardware acceleration enabled.";
  }

  return "An unknown WebGL error occurred.";
}
