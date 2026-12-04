import { css } from '@emotion/react';
import { SegmentedControl } from 'glisse';

import { TabItem } from '@/shared/types';

interface TabNavigationProps {
    tabs: TabItem[];
    activeTab: string;
    onActiveChange: (activeTab: string) => void;
    /** 탭 묶음의 이름(화면 읽기용) */
    ariaLabel: string;
}

const TabNavigation = ({ tabs, activeTab, onActiveChange, ariaLabel }: TabNavigationProps) => {
    return (
        <div css={tabNavigationStyle}>
            <SegmentedControl
                css={segmentStyle(tabs.length)}
                aria-label={ariaLabel}
                items={tabs.map((tab) => ({ value: tab.id, label: tab.title }))}
                value={activeTab}
                onValueChange={onActiveChange}
            />
        </div>
    );
};

const tabNavigationStyle = css`
    display: flex;
    container-type: inline-size;
    padding: 8px 16px;
    background: #ffffff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
`;

// glisse 탭 폭은 고정 길이라 상자 폭(cqw)을 탭 수로 나눠 가로를 채운다. cqw를 모르면 고정 폭.
const segmentStyle = (count: number) => css`
    --lg-control-size: 44px;
    --lg-tab-width: 120px;

    @supports (width: 1cqw) {
        --lg-tab-width: calc(100cqw / ${count});
    }
`;

export default TabNavigation;
