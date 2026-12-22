// Shared sRGB values without the CSS prefix, as expected by PowerPoint.
export const palette = {
  midnight: '09212B',
  ink: '3E2723',
  brown: '5D4037',
  orange: 'F57C00',
  blue: '056598',
  paper: 'FAF6EE'
}

// Technical drawing colours, separate from the communication swatches.
export const surveyColours = { station: '9A140C', traverse: 'E65100' }

export const colourVariables = Object.entries(palette)
  .map(([name, value]) => `--${name}:#${value};`)
  .join('')
