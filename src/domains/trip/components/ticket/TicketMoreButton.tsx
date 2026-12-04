import { css } from '@emotion/react';
import { Button } from 'glisse';
import { MoreHorizontal } from 'lucide-react';

interface TicketMoreButtonProps {
    placement: 'band' | 'photo';
    onClick: () => void;
}

// 사진·남색 띠 모두 어두운 바탕이라 어두운 유리. 보이는 크기는 그대로, 누르는 범위만 44px로 넓힌다.
const TicketMoreButton = ({ placement, onClick }: TicketMoreButtonProps) => (
    <Button
        css={moreButtonStyle}
        data-theme='dark'
        size={placement === 'photo' ? 'sm' : 'md'}
        icon={<MoreHorizontal />}
        aria-label='옵션 더보기'
        onClick={(event) => {
            event.stopPropagation();
            onClick();
        }}
    />
);

const moreButtonStyle = css`
    flex-shrink: 0;

    &::before {
        content: '';
        position: absolute;
        inset: -8px;
    }
`;

export default TicketMoreButton;
