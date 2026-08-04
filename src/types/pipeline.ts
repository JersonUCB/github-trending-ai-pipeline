import { TrendingRepository} from '../models/trendingRepository.js';
import { Repository, EnrichedRepository } from '../models/repository.js';
/* eslint-disable no-unused-vars */
export enum Label {
    TRENDING = 'TRENDING',
    REPOSITORY = 'REPOSITORY',
    README = 'README',
}

export interface PipelineUserData {
    repository: TrendingRepository | Repository | EnrichedRepository;
}
