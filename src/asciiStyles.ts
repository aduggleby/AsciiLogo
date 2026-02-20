import figlet from 'figlet'
import threeD from 'figlet/fonts/3-D'
import banner from 'figlet/fonts/Banner'
import banner3D from 'figlet/fonts/Banner3-D'
import big from 'figlet/fonts/Big'
import block from 'figlet/fonts/Block'
import bubble from 'figlet/fonts/Bubble'
import caligraphy from 'figlet/fonts/Caligraphy'
import chunky from 'figlet/fonts/Chunky'
import colossal from 'figlet/fonts/Colossal'
import computer from 'figlet/fonts/Computer'
import cybermedium from 'figlet/fonts/Cybermedium'
import digital from 'figlet/fonts/Digital'
import doom from 'figlet/fonts/Doom'
import threeDDiagonal from 'figlet/fonts/3D Diagonal'
import ansiCompact from 'figlet/fonts/ANSI Compact'
import ansiRegular from 'figlet/fonts/ANSI Regular'
import ansiShadow from 'figlet/fonts/ANSI Shadow'
import eftiItalic from 'figlet/fonts/Efti Italic'
import ghost from 'figlet/fonts/Ghost'
import henry3D from 'figlet/fonts/Henry 3D'
import isometric1 from 'figlet/fonts/Isometric1'
import isometric2 from 'figlet/fonts/Isometric2'
import isometric3 from 'figlet/fonts/Isometric3'
import isometric4 from 'figlet/fonts/Isometric4'
import italic from 'figlet/fonts/Italic'
import kontoSlant from 'figlet/fonts/Konto Slant'
import larry3D from 'figlet/fonts/Larry 3D'
import larry3D2 from 'figlet/fonts/Larry 3D 2'
import lean from 'figlet/fonts/Lean'
import peaksSlant from 'figlet/fonts/Peaks Slant'
import roman from 'figlet/fonts/Roman'
import script from 'figlet/fonts/Script'
import shadow from 'figlet/fonts/Shadow'
import slant from 'figlet/fonts/Slant'
import slantRelief from 'figlet/fonts/Slant Relief'
import small from 'figlet/fonts/Small'
import smallSlant from 'figlet/fonts/Small Slant'
import speed from 'figlet/fonts/Speed'
import standard from 'figlet/fonts/Standard'
import ticksSlant from 'figlet/fonts/Ticks Slant'
import twisted from 'figlet/fonts/Twisted'
import univers from 'figlet/fonts/Univers'
import varsity from 'figlet/fonts/Varsity'

type StyleOption = {
  id: string
  label: string
  font: string
  variant?: 'normal' | 'bold' | 'shadow'
}

export type RenderedStyle = StyleOption & {
  art: string
}

const FONT_DATA: Record<string, string> = {
  '3-D': threeD,
  Banner: banner,
  'Banner3-D': banner3D,
  Big: big,
  Block: block,
  Bubble: bubble,
  Caligraphy: caligraphy,
  Chunky: chunky,
  Colossal: colossal,
  Computer: computer,
  Cybermedium: cybermedium,
  Digital: digital,
  Doom: doom,
  '3D Diagonal': threeDDiagonal,
  'ANSI Compact': ansiCompact,
  'ANSI Regular': ansiRegular,
  'ANSI Shadow': ansiShadow,
  'Efti Italic': eftiItalic,
  Ghost: ghost,
  'Henry 3D': henry3D,
  Isometric1: isometric1,
  Isometric2: isometric2,
  Isometric3: isometric3,
  Isometric4: isometric4,
  Italic: italic,
  'Konto Slant': kontoSlant,
  'Larry 3D': larry3D,
  'Larry 3D 2': larry3D2,
  Lean: lean,
  'Peaks Slant': peaksSlant,
  Roman: roman,
  Script: script,
  Shadow: shadow,
  Slant: slant,
  'Slant Relief': slantRelief,
  Small: small,
  'Small Slant': smallSlant,
  Speed: speed,
  Standard: standard,
  'Ticks Slant': ticksSlant,
  Twisted: twisted,
  Univers: univers,
  Varsity: varsity,
}

const BASE_STYLE_OPTIONS: StyleOption[] = [
  { id: 'ansi-regular', label: 'ANSI Regular', font: 'ANSI Regular' },
  { id: 'ansi-shadow', label: 'ANSI Shadow', font: 'ANSI Shadow' },
  { id: 'standard', label: 'Standard', font: 'Standard' },
  { id: 'big', label: 'Big', font: 'Big' },
  { id: 'slant', label: 'Slant', font: 'Slant' },
  { id: 'roman', label: 'Roman', font: 'Roman' },
  { id: 'shadow', label: 'Shadow', font: 'Shadow' },
  { id: 'bubble', label: 'Bubble', font: 'Bubble' },
  { id: 'block', label: 'Block', font: 'Block' },
  { id: 'doom', label: 'Doom', font: 'Doom' },
  { id: 'digital', label: 'Digital', font: 'Digital' },
  { id: 'script', label: 'Script', font: 'Script' },
  { id: 'varsity', label: 'Varsity', font: 'Varsity' },
  { id: 'colossal', label: 'Colossal', font: 'Colossal' },
  { id: 'banner', label: 'Banner', font: 'Banner' },
  { id: 'banner3d', label: 'Banner3-D', font: 'Banner3-D' },
  { id: 'small', label: 'Small', font: 'Small' },
  { id: 'computer', label: 'Computer', font: 'Computer' },
  { id: 'cybermedium', label: 'Cybermedium', font: 'Cybermedium' },
  { id: 'chunky', label: 'Chunky', font: 'Chunky' },
  { id: 'ghost', label: 'Ghost', font: 'Ghost' },
  { id: 'speed', label: 'Speed', font: 'Speed' },
  { id: 'caligraphy', label: 'Caligraphy', font: 'Caligraphy' },
  { id: 'threed', label: '3-D', font: '3-D' },
  { id: 'univers', label: 'Univers', font: 'Univers' },
  { id: 'ansi-compact', label: 'ANSI Compact', font: 'ANSI Compact' },
  { id: 'slant-relief', label: 'Slant Relief', font: 'Slant Relief' },
  { id: 'konto-slant', label: 'Konto Slant', font: 'Konto Slant' },
  { id: 'peaks-slant', label: 'Peaks Slant', font: 'Peaks Slant' },
  { id: 'small-slant', label: 'Small Slant', font: 'Small Slant' },
  { id: 'ticks-slant', label: 'Ticks Slant', font: 'Ticks Slant' },
  { id: 'lean', label: 'Lean', font: 'Lean' },
  { id: 'italic', label: 'Italic', font: 'Italic' },
  { id: 'efti-italic', label: 'Efti Italic', font: 'Efti Italic' },
  { id: 'isometric1', label: 'Isometric1', font: 'Isometric1' },
  { id: 'isometric2', label: 'Isometric2', font: 'Isometric2' },
  { id: 'isometric3', label: 'Isometric3', font: 'Isometric3' },
  { id: 'isometric4', label: 'Isometric4', font: 'Isometric4' },
  { id: 'henry-3d', label: 'Henry 3D', font: 'Henry 3D' },
  { id: 'larry-3d', label: 'Larry 3D', font: 'Larry 3D' },
  { id: 'larry-3d-2', label: 'Larry 3D 2', font: 'Larry 3D 2' },
  { id: 'three-d-diagonal', label: '3D Diagonal', font: '3D Diagonal' },
  { id: 'twisted', label: 'Twisted', font: 'Twisted' },
]

const DERIVED_STYLE_OPTIONS: StyleOption[] = [
  { id: 'standard-bold', label: 'Standard Bold', font: 'Standard', variant: 'bold' },
  { id: 'doom-bold', label: 'Doom Bold', font: 'Doom', variant: 'bold' },
  { id: 'slant-bold', label: 'Slant Bold', font: 'Slant', variant: 'bold' },
  { id: 'standard-shadow', label: 'Standard Shadow+', font: 'Standard', variant: 'shadow' },
  { id: 'big-shadow', label: 'Big Shadow+', font: 'Big', variant: 'shadow' },
  { id: 'roman-shadow', label: 'Roman Shadow+', font: 'Roman', variant: 'shadow' },
]

export const STYLE_OPTIONS: StyleOption[] = [...BASE_STYLE_OPTIONS, ...DERIVED_STYLE_OPTIONS]

let loaded = false

function loadFonts() {
  if (loaded) return

  for (const [fontName, fontData] of Object.entries(FONT_DATA)) {
    figlet.parseFont(fontName, fontData)
  }

  loaded = true
}

function sanitizeInput(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

function applyBoldVariant(art: string) {
  return art
    .split('\n')
    .map((line) =>
      [...line]
        .map((char) => (char === ' ' ? ' ' : `${char}${char}`))
        .join('')
    )
    .join('\n')
}

function applyShadowVariant(art: string) {
  const lines = art.split('\n')
  const width = Math.max(...lines.map((line) => line.length), 0)
  const base = lines.map((line) => line.padEnd(width, ''))
  const shadow = Array.from({ length: base.length + 1 }, () =>
    Array.from({ length: width + 2 }, () => ' ')
  )

  for (let y = 0; y < base.length; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (base[y][x] !== ' ') {
        shadow[y + 1][x + 2] = '.'
      }
    }
  }

  for (let y = 0; y < base.length; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (base[y][x] !== ' ') {
        shadow[y][x] = base[y][x]
      }
    }
  }

  return shadow.map((line) => line.join('').replace(/\s+$/, '')).join('\n')
}

function applyVariant(art: string, variant: StyleOption['variant']) {
  if (variant === 'bold') return applyBoldVariant(art)
  if (variant === 'shadow') return applyShadowVariant(art)
  return art
}

export function renderAsciiStyles(input: string): RenderedStyle[] {
  loadFonts()

  const value = sanitizeInput(input)
  const text = value.length > 0 ? value : 'ASCII LOGO'

  return STYLE_OPTIONS.map((style) => ({
    ...style,
    art: applyVariant(
      figlet.textSync(text, {
        font: style.font,
        horizontalLayout: 'default',
        verticalLayout: 'default',
        whitespaceBreak: true,
        width: 120,
      }),
      style.variant
    ),
  }))
}
