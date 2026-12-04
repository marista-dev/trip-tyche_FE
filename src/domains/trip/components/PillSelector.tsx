import React, { useCallback, useEffect, useRef } from 'react';

import { css } from '@emotion/react';
import { Button } from 'glisse';

import { COLORS } from '@/shared/constants/style';
import { GLASS_FILL } from '@/shared/styles/glassControls';

export interface Pill {
    key: string;
    label: string;
    caption: string;
}

interface PillSelectorProps {
    pills: Pill[];
    activeKey: string;
    onSelect: (key: string) => void;
    ariaLabel: string;
}

const PillSelector = React.memo(({ pills, activeKey, onSelect, ariaLabel }: PillSelectorProps) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

    const scrollToCenter = useCallback((key: string) => {
        const container = scrollContainerRef.current;
        const button = buttonRefs.current.get(key);
        if (!(container && button)) return;
        const targetScrollLeft = button.offsetLeft - container.offsetWidth / 2 + button.offsetWidth / 2;
        container.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        if (activeKey) scrollToCenter(activeKey);
    }, [activeKey, scrollToCenter]);

    return (
        <div css={wrapper}>
            <div ref={scrollContainerRef} css={scrollArea} role='group' aria-label={ariaLabel}>
                {pills.map(({ key, label, caption }) => {
                    const isActive = activeKey === key;
                    return (
                        <Button
                            key={key}
                            ref={(element) => {
                                if (element) buttonRefs.current.set(key, element);
                                else buttonRefs.current.delete(key);
                            }}
                            css={pillStyle}
                            variant={isActive ? 'filled' : 'glass'}
                            aria-pressed={isActive}
                            onClick={() => onSelect(key)}
                        >
                            <span css={pillText}>
                                <span css={labelText}>{label}</span>
                                <span css={captionText}>{caption}</span>
                            </span>
                        </Button>
                    );
                })}
            </div>
        </div>
    );
});

const wrapper = css`
    background: #fff;
    padding: 12px 0 13px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    flex-shrink: 0;
`;

const scrollArea = css`
    --lg-fill: ${COLORS.PRIMARY};
    --lg-field-glass: ${GLASS_FILL.control};
    --lg-field-glass-active: ${GLASS_FILL.controlActive};
    display: flex;
    gap: 8px;
    padding: 2px 16px;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`;

const pillStyle = css`
    --lg-control-size: 46px;
    flex-shrink: 0;
    min-width: 68px;
    padding-inline: 16px;
`;

const pillText = css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    line-height: 1.15;
`;

const labelText = css`
    font-size: 13px;
    font-weight: 700;
    letter-spacing: -0.1px;
`;

const captionText = css`
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.4px;
    opacity: 0.7;
    font-variant-numeric: tabular-nums;
`;

export default PillSelector;
