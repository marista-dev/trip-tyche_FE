import { useCallback, useEffect, useRef } from 'react';

const TEXT_FIELD = 'input, textarea, select, [contenteditable]';

/**
 * <dialog>는 열릴 때 처음 포커스할 수 있는 요소로 포커스를 옮긴다. 입력칸이면 모바일 키보드가 바로 올라와 시트를 덮는다.
 * 내용 상자에 펼쳐 쓰면 포커스가 상자로 가고, 입력칸은 눌러야 포커스를 받는다. 상자에는 overlayFocusTarget 스타일을 준다.
 */
export const useOverlayFocus = (active: boolean) => {
    const target = useRef<HTMLDivElement | null>(null);

    // <dialog>가 열리기 전에 autofocus가 붙어 있어야 브라우저가 이 상자를 고른다
    const attach = useCallback((element: HTMLDivElement | null) => {
        target.current = element;
        element?.setAttribute('autofocus', '');
    }, []);

    // autofocus를 따르지 않는 브라우저가 입력칸으로 보냈다면 되돌린다
    useEffect(() => {
        const element = target.current;
        const focused = document.activeElement;
        if (!active || !element || !(focused instanceof HTMLElement)) return;
        if (element.contains(focused) && focused.matches(TEXT_FIELD)) element.focus({ preventScroll: true });
    }, [active]);

    return { ref: attach, tabIndex: -1 };
};
