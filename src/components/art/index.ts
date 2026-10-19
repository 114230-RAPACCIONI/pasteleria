import type { ComponentType } from 'react';
import {
  CarrotSlice,
  CarrotWhole,
  MatildaSlice,
  MatildaWhole,
  RedVelvetSlice,
  RedVelvetWhole,
  SelvaNegraSlice,
  SelvaNegraWhole,
} from './tortas';
import {
  CocoDdlSlice,
  CocoDdlWhole,
  FrutillaSlice,
  FrutillaWhole,
  KeyLimeSlice,
  KeyLimeWhole,
  LemonPieSlice,
  LemonPieWhole,
  RicotaSlice,
  RicotaWhole,
  StreuselSlice,
  StreuselWhole,
} from './tartas';
import {
  AlfajoresSlice,
  AlfajoresWhole,
  CookiesSlice,
  CookiesWhole,
  PepasSlice,
  PepasWhole,
  SableeSlice,
  SableeWhole,
} from './galletitas';
import {
  BrownieSlice,
  BrownieWhole,
  BudinBananaSlice,
  BudinBananaWhole,
  BudinLimonSlice,
  BudinLimonWhole,
  MuffinsSlice,
  MuffinsWhole,
} from './budines';

export interface ProductIllustration {
  Whole: ComponentType;
  Slice: ComponentType;
}

/** Ilustración propia de cada producto (entero + porción), por id del catálogo. */
export const illustrations: Readonly<Record<string, ProductIllustration>> = {
  'carrot-cake': { Whole: CarrotWhole, Slice: CarrotSlice },
  matilda: { Whole: MatildaWhole, Slice: MatildaSlice },
  'red-velvet': { Whole: RedVelvetWhole, Slice: RedVelvetSlice },
  'selva-negra': { Whole: SelvaNegraWhole, Slice: SelvaNegraSlice },
  'lemon-pie': { Whole: LemonPieWhole, Slice: LemonPieSlice },
  'key-lime-pie': { Whole: KeyLimeWhole, Slice: KeyLimeSlice },
  'streusel-de-peras': { Whole: StreuselWhole, Slice: StreuselSlice },
  'tarta-de-frutilla': { Whole: FrutillaWhole, Slice: FrutillaSlice },
  'tarta-de-coco-y-ddl': { Whole: CocoDdlWhole, Slice: CocoDdlSlice },
  'tarta-de-ricota': { Whole: RicotaWhole, Slice: RicotaSlice },
  cookies: { Whole: CookiesWhole, Slice: CookiesSlice },
  alfajores: { Whole: AlfajoresWhole, Slice: AlfajoresSlice },
  pepas: { Whole: PepasWhole, Slice: PepasSlice },
  'sablee-de-almendras': { Whole: SableeWhole, Slice: SableeSlice },
  'budin-de-limon': { Whole: BudinLimonWhole, Slice: BudinLimonSlice },
  'budin-de-banana': { Whole: BudinBananaWhole, Slice: BudinBananaSlice },
  'muffins-de-arandanos': { Whole: MuffinsWhole, Slice: MuffinsSlice },
  brownie: { Whole: BrownieWhole, Slice: BrownieSlice },
};
