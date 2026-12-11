import type { CoverKey } from '../../data/types';
import { CloudNovaCover } from './CloudNovaCover';
import { WealthWiseCover } from './WealthWiseCover';
import { CloudNotesCover } from './CloudNotesCover';
import { CicdCover } from './CicdCover';
import { CoverFrame } from './CoverFrame';

export function ProjectCover({ cover, title }: { cover: CoverKey; title: string }) {
  switch (cover) {
    case 'cloudnova':
      return <CloudNovaCover />;
    case 'wealthwise':
      return <WealthWiseCover />;
    case 'cloudnotes':
      return <CloudNotesCover />;
    case 'cicd':
      return <CicdCover />;
    default:
      return (
        <CoverFrame label={title}>
          {() => (
            <text x={320} y={212} fill="#ededf0" fontSize="28" fontWeight="600" textAnchor="middle">
              {title}
            </text>
          )}
        </CoverFrame>
      );
  }
}
