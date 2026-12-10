import { SubjectData, SubjectId } from '../types';
import { ipasData } from './ipas';
import { matematikaData } from './matematika';
import { bindData } from './bind';
import { bingData } from './bing';

export const SUBJECTS: Record<SubjectId, SubjectData> = {
  ipas: ipasData,
  matematika: matematikaData,
  bind: bindData,
  bing: bingData,
};

export const SUBJECT_LIST: SubjectData[] = [
  ipasData,
  matematikaData,
  bindData,
  bingData,
];
