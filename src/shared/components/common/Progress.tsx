import { css } from '@emotion/react';
import { Progress as GlassProgress } from 'glisse';

import { COLORS } from '@/shared/constants/style';

type SizeType = 'lg' | 'sm';

interface ProgressProps {
    title: string;
    count: number;
    size?: SizeType;
}

const Progress = ({ title, count, size = 'sm' }: ProgressProps) => {
    return (
        <div css={container}>
            <div css={label(size)}>
                <span>{title}</span>
                <span>{count}%</span>
            </div>

            <GlassProgress css={bar(size === 'sm' && count === 100)} aria-label={title} value={count} max={100} />
        </div>
    );
};

const container = css`
    display: flex;
    flex-direction: column;
`;

const label = (size: SizeType) => css`
    display: flex;
    justify-content: space-between;
    font-size: ${size === 'sm' ? '12px' : '14px'};
    color: ${COLORS.TEXT.DESCRIPTION};
    margin-bottom: 6px;
`;

// glisse 막대는 최대 360px이라 부모 폭을 다 쓰게 푼다. 작은 막대는 다 차면 초록이 된다.
const bar = (completed: boolean) => css`
    --lg-fill: ${completed ? COLORS.PROGRESS.GREEN : COLORS.PROGRESS.BLUE};
    max-width: none;
`;

export default Progress;
