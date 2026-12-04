import { css } from '@emotion/react';
import { Progress, Spinner } from 'glisse';

import { MANAGE_TOKENS } from '@/domains/media/components/manage/tokens';

interface PendingPhotoCellProps {
    previewUrl: string;
}

const PendingPhotoCell = ({ previewUrl }: PendingPhotoCellProps) => (
    <div css={cellStyle} aria-label='업로드 중인 사진'>
        {/* HEIC는 Safari 밖에서는 미리보기를 못 그린다. 깨진 아이콘 대신 빈 칸(스피너)으로 두고, 처리 후 WebP로 바뀐다 */}
        <img
            src={previewUrl}
            alt=''
            css={imgStyle}
            onError={(e) => {
                e.currentTarget.style.visibility = 'hidden';
            }}
        />
        <div css={cornerBadgeStyle} data-theme='dark'>
            <Spinner size='sm' aria-hidden='true' />
        </div>
        <Progress css={progressBarStyle} aria-hidden='true' />
    </div>
);

const cellStyle = css`
    position: relative;
    aspect-ratio: 1 / 1;
    width: 100%;
    border-radius: ${MANAGE_TOKENS.radius.pill}px;
    overflow: hidden;
    background: ${MANAGE_TOKENS.bg};
`;

const imgStyle = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

const cornerBadgeStyle = css`
    position: absolute;
    top: 6px;
    right: 6px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: grid;
    place-items: center;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
`;

const progressBarStyle = css`
    --lg-fill: ${MANAGE_TOKENS.accent};
    --lg-rail: rgba(255, 255, 255, 0.25);
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    max-width: none;
    height: 3px;
    border-radius: 0;
`;

export default PendingPhotoCell;
