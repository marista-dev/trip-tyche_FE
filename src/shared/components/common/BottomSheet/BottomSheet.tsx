import { ReactNode, useRef } from 'react';

import { css } from '@emotion/react';
import { Sheet, type SheetSnapPoint } from 'glisse';

import { useLocalizedLabel } from '@/shared/hooks/useLocalizedLabel';
import { useOverlayFocus } from '@/shared/hooks/useOverlayFocus';
import { glassSheet, overlayFocusTarget } from '@/shared/styles/glassOverlay';

interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    /** 머리 바 가운데 제목(한 줄). 시트의 이름이 된다. */
    title?: ReactNode;
    /** 머리 바 오른쪽 마무리 동작(완료 등) */
    action?: ReactNode;
    closeButton?: boolean;
    /** 제목이 없을 때 시트 이름 */
    ariaLabel?: string;
    maxHeight?: string;
    /** 고정 높이. 자식이 `flex: 1`로 남은 높이를 채울 수 있다. */
    height?: string;
}

/** glisse는 숫자를 창 높이의 비율로 읽는다. '88vh'·'50%'는 비율로, '320px'은 그대로. */
const toSnapPoint = (value: string): SheetSnapPoint => {
    const ratio = value.match(/^([\d.]+)(?:vh|dvh|svh|lvh|%)$/);
    return ratio ? Number(ratio[1]) / 100 : value;
};

/** 아래에서 올라오는 불투명 시트. ✕·끌어내리기·바깥 누르기로 닫힌다. */
const BottomSheet = ({
    isOpen,
    onClose,
    children,
    title,
    action,
    closeButton = true,
    ariaLabel,
    maxHeight = '80vh',
    height,
}: BottomSheetProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const focus = useOverlayFocus(isOpen);
    useLocalizedLabel(dialogRef, { selector: '.lg-sheet-close', label: '닫기' });

    // 닫히는 동안에는 마지막 내용을 그대로 둔다(부모가 닫으며 내용을 비워도 시트가 비지 않게)
    const shownChildren = useRef(children);
    if (isOpen) shownChildren.current = children;

    return (
        <Sheet
            ref={dialogRef}
            open={isOpen}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
            title={title}
            action={action}
            closeButton={closeButton}
            snapPoints={height ? [toSnapPoint(height)] : undefined}
            aria-label={title ? undefined : ariaLabel}
            data-theme='light'
            css={glassSheet(height ? { fill: true } : { maxHeight })}
        >
            <div {...focus} css={[overlayFocusTarget, height && fillStyle]}>
                {isOpen ? children : shownChildren.current}
            </div>
        </Sheet>
    );
};

const fillStyle = css`
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
`;

export default BottomSheet;
