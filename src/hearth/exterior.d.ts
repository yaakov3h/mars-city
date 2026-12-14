import type {Group, Mesh} from 'three';
import type {World} from '../world';
export const HEARTH_ID:string;
export const HEARTH_PLOT:Readonly<{q:number;r:number}>;
export function buildHearth(parcel:Group,world:World):{root:Group;door:Group;target:Mesh};
