import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { css } from '@emotion/react';

import { useToastStore } from '@/shared/stores/useToastStore';

const TOAST_VISIBLE_DURATION = 2500;
const TOAST_FADE_DURATION = 200;

const Toast: React.FC = () => {
    const isVisible = useToastStore((state) => state.isVisible);
    const message = useToastStore((state) => state.message);
    const hideToast = useToastStore((state) => state.hideToast);

    const [isAnimating, setIsAnimating] = useState(false);
    const toastRef = useRef<HTMLDivElement>(null);
    const isRendered = isVisible || isAnimating;

    // 시트·다이얼로그(<dialog>)는 top layer라 z-index로 못 덮는다. 토스트도 popover로 top layer에 올리고,
    // 메시지마다 다시 올려 그 사이 열린 <dialog>보다 위에 둔다. popover를 모르면 fixed + z-index.
    useLayoutEffect(() => {
        const element = toastRef.current;
        if (!element || typeof element.showPopover !== 'function') return;
        element.setAttribute('popover', 'manual');
        if (element.matches(':popover-open')) element.hidePopover();
        element.showPopover();
    }, [isRendered, message]);

    useEffect(() => {
        if (isVisible) {
            setIsAnimating(true);
            const hideTimer = setTimeout(() => {
                setIsAnimating(false);
            }, TOAST_VISIBLE_DURATION);
            const removeTimer = setTimeout(() => {
                hideToast();
            }, TOAST_VISIBLE_DURATION + TOAST_FADE_DURATION);
            return () => {
                clearTimeout(hideTimer);
                clearTimeout(removeTimer);
            };
        }
    }, [isVisible, hideToast]);

    if (!isRendered) {
        return null;
    }

    return (
        <div
            ref={toastRef}
            css={[toastStyle, isAnimating ? toastEnterStyle : toastLeaveStyle]}
            role='status'
            aria-live='polite'
        >
            {message}
        </div>
    );
};

const toastStyle = css`
    /* popover의 기본 스타일(inset: 0, margin: auto, border, overflow)을 걷어낸다 */
    inset: auto;
    margin: 0;
    border: none;
    overflow: visible;
    width: 90vw;
    max-width: 388px;
    min-height: 52px;
    position: fixed;
    bottom: 84px;
    left: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 14px 20px;
    border-radius: 12px;
    background-color: rgba(0, 113, 227, 1);
    color: #ffffff;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.224px;
    line-height: 1.43;
    z-index: 1010;
    transition:
        opacity 0.2s ease-in,
        transform 0.2s ease-in;
    box-shadow:
        0 4px 20px rgba(0, 113, 227, 0.28),
        0 1px 4px rgba(0, 0, 0, 0.1);

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const toastEnterStyle = css`
    opacity: 1;
    transform: translateX(-50%) translateY(0);
`;

const toastLeaveStyle = css`
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
`;

export default Toast;
