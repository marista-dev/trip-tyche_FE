import { css } from '@emotion/react';
import { Glass, Menu } from 'glisse';
import { Calendar, Check, MapPin, Trash2 } from 'lucide-react';

import { MANAGE_TOKENS } from '@/domains/media/components/manage/tokens';
import { GLASS_CONTROL, glassControls } from '@/shared/styles/glassControls';

interface SelectionActionFABProps {
    selectedCount: number;
    onEditLocation: () => void;
    onEditDate: () => void;
    onDelete: () => void;
}

const SelectionActionFAB = ({ selectedCount, onEditLocation, onEditDate, onDelete }: SelectionActionFABProps) => (
    <>
        <Menu
            css={fabStyle}
            aria-label='선택 작업'
            align='start'
            items={[
                { label: '위치 수정', icon: <MapPin />, onSelect: onEditLocation },
                { label: '날짜 수정', icon: <Calendar />, onSelect: onEditDate },
                'separator',
                { label: '삭제', icon: <Trash2 />, onSelect: onDelete, destructive: true },
            ]}
        />

        <Glass tint='#111111' css={countChipStyle} aria-live='polite'>
            <Check size={14} strokeWidth={2.4} />
            {selectedCount}장 선택
        </Glass>
    </>
);

const fabStyle = css`
    ${glassControls('light')};
    position: fixed;
    left: 20px;
    bottom: calc(24px + var(--app-safe-bottom));
    z-index: 75;

    /* 펼친 목록은 글자가 읽히도록 glisse 기본 막으로 */
    .lg-menu-card {
        --lg-glass: rgb(255 255 255 / 0.6);
    }
`;

const countChipStyle = css`
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(24px + var(--app-safe-bottom));
    z-index: 75;
    width: max-content;
    height: ${GLASS_CONTROL}px;
    margin: 0 auto;
    padding: 0 22px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-family: ${MANAGE_TOKENS.font};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.3px;
    pointer-events: none;
    white-space: nowrap;
`;

export default SelectionActionFAB;
