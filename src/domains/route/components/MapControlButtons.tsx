import { css } from '@emotion/react';
import { Button } from 'glisse';
import { CalendarDays, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

import { formatDotDateWithWeekday } from '@/libs/utils/date';
import BackButton from '@/shared/components/common/Button/BackButton';
import GlassTopBar, { GlassCaption } from '@/shared/components/common/GlassTopBar';
import { GLASS_CONTROL, GLASS_PRIMARY, glassControls } from '@/shared/styles/glassControls';

interface MapControlButtonsProps {
    /** 핀에 머무는 중이거나 재생이 끝났을 때. 이동 중에는 뒤로 가기만 남긴다 */
    isVisible: boolean;
    isComplete: boolean;
    isPaused: boolean;
    currentPinPointIndex: number;
    totalPinPoints: number;
    currentDate?: string;
    handler: {
        handleDateViewClick: () => void;
        handleRestart: () => void;
        handlePauseToggle: () => void;
        handlePrevPin: () => void;
        handleNextPin: () => void;
        handleBack: () => void;
    };
}

const playbackAction = (isComplete: boolean, isPaused: boolean, handler: MapControlButtonsProps['handler']) => {
    if (isComplete) return { Icon: RotateCcw, label: '다시 재생', handleClick: handler.handleRestart };
    if (isPaused) return { Icon: Play, label: '재생', handleClick: handler.handlePauseToggle };
    return { Icon: Pause, label: '일시정지', handleClick: handler.handlePauseToggle };
};

const MapControlButtons = ({
    isVisible,
    isComplete,
    isPaused,
    currentPinPointIndex,
    totalPinPoints,
    currentDate,
    handler,
}: MapControlButtonsProps) => {
    const formattedDate = formatDotDateWithWeekday(currentDate);
    const action = playbackAction(isComplete, isPaused, handler);
    const showNav = isPaused && !isComplete;

    return (
        <>
            <GlassTopBar
                zIndex={90}
                leading={<BackButton onClick={handler.handleBack} />}
                trailing={
                    isVisible && (
                        <Button
                            icon={<CalendarDays />}
                            aria-label='날짜별 사진 보기'
                            onClick={handler.handleDateViewClick}
                        />
                    )
                }
            >
                {isVisible && (
                    <GlassCaption css={captionColor} live={false}>
                        <span css={progressStyle}>
                            {currentPinPointIndex + 1}/{totalPinPoints}
                        </span>
                        {formattedDate && (
                            <>
                                <span css={dividerStyle} aria-hidden />
                                <span css={dateStyle}>{formattedDate}</span>
                            </>
                        )}
                    </GlassCaption>
                )}
            </GlassTopBar>

            {isVisible && (
                <div css={playbackStyle}>
                    <span css={slotStyle}>
                        {showNav && (
                            <Button
                                icon={<ChevronLeft />}
                                aria-label='이전 핀'
                                disabled={currentPinPointIndex <= 0}
                                onClick={handler.handlePrevPin}
                            />
                        )}
                    </span>
                    <Button
                        css={primaryStyle}
                        icon={<action.Icon />}
                        aria-label={action.label}
                        onClick={action.handleClick}
                    />
                    <span css={slotStyle}>
                        {showNav && (
                            <Button
                                icon={<ChevronRight />}
                                aria-label='다음 핀'
                                disabled={currentPinPointIndex >= totalPinPoints - 1}
                                onClick={handler.handleNextPin}
                            />
                        )}
                    </span>
                </div>
            )}
        </>
    );
};

const captionColor = css`
    color: #0f172a;
`;

const progressStyle = css`
    flex: none;
    font-size: 13px;
    font-weight: 700;
    opacity: 0.55;
`;

const dividerStyle = css`
    flex: none;
    width: 1px;
    height: 14px;
    background: currentColor;
    opacity: 0.2;
`;

const dateStyle = css`
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
    overflow: hidden;
    text-overflow: ellipsis;
`;

const playbackStyle = css`
    ${glassControls('light')};
    position: absolute;
    bottom: calc(20px + var(--app-safe-bottom));
    left: 0;
    right: 0;
    z-index: 90;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    pointer-events: none;

    .lg-button {
        pointer-events: auto;
    }
`;

// 이전·다음이 나타나도 가운데 재생 버튼이 움직이지 않도록 자리를 비워 둔다
const slotStyle = css`
    width: ${GLASS_CONTROL}px;
    height: ${GLASS_CONTROL}px;
`;

const primaryStyle = css`
    --lg-control-size: ${GLASS_PRIMARY}px;
    --glass-icon: 26px;
`;

export default MapControlButtons;
