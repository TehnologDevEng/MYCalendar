import { ShiftCode } from './scheduleData';

export interface ShiftVisualStyle {
  cell: string;
  swatch: string;
  text: string;
  surface: string;
  ring: string;
  roadDot?: boolean;
}

/**
 * Restrained obsidian palette:
 * - Working shifts ('y'): signature MYPlaner teal — clear primary visual anchor
 * - Road day ('d'): calm neutral cell with a single amber dot — zero visual noise
 * - Rest day ('v'): quiet recessed dark neutral — lets working blocks breathe
 * - Vacation ('o'): soft muted rose — immediately visible inside quiet rest periods
 */
export const SHIFT_STYLES: Record<ShiftCode, ShiftVisualStyle> = {
  y: {
    cell: 'bg-[#00BCC5]/16 border-[#00BCC5]/40 text-[#E8FCFD] hover:bg-[#00BCC5]/24 hover:border-[#00BCC5]/70',
    swatch: 'bg-[#00BCC5]/20 border-[#00BCC5]/55 text-[#5CE6ED]',
    text: 'text-[#00BCC5]',
    surface: 'bg-[#00BCC5]/12 border-[#00BCC5]/40 text-[#E8FCFD]',
    ring: 'ring-[#00BCC5]/70',
  },
  d: {
    cell: 'bg-[#151519] border-[#2A2A32] text-[#E6E8EE] hover:bg-[#1E1E24] hover:border-[#42424E]',
    swatch: 'bg-[#151519] border-[#2E2E38] text-[#E6E8EE]',
    text: 'text-[#D2D6DC]',
    surface: 'bg-[#151519] border-[#2E2E38] text-[#F7F8F8]',
    ring: 'ring-amber-400/70',
    roadDot: true,
  },
  v: {
    cell: 'bg-[#0B0B0D] border-[#1A1A1F] text-[#666C78] hover:bg-[#141418] hover:border-[#2A2A32] hover:text-[#B0B6C2]',
    swatch: 'bg-[#0E0E11] border-[#24242B] text-[#7E8592]',
    text: 'text-[#8A8F98]',
    surface: 'bg-[#121215] border-[#24242B] text-[#C8CCD4]',
    ring: 'ring-[#5C616B]/70',
  },
  o: {
    cell: 'bg-rose-500/14 border-rose-400/40 text-rose-200 hover:bg-rose-500/22 hover:border-rose-400/65',
    swatch: 'bg-rose-500/20 border-rose-400/55 text-rose-200',
    text: 'text-rose-300',
    surface: 'bg-rose-500/12 border-rose-400/40 text-rose-100',
    ring: 'ring-rose-400/70',
  },
};
