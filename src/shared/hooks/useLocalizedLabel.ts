import { useEffect, type RefObject } from 'react';

/**
 * glisse가 그리는 버튼(시트 ✕, 입력칸 지우기)은 영어 이름이 고정이다.
 * 그 버튼은 열리거나 글자가 생길 때 새로 그려지므로, root 아래가 바뀔 때마다 이름을 다시 붙인다.
 * root는 ref 요소, `closest`를 주면 그 조상.
 */
export const useLocalizedLabel = (
    ref: RefObject<Element | null>,
    { selector, label, closest }: { selector: string; label: string; closest?: string },
) => {
    useEffect(() => {
        const element = ref.current;
        const root = element && (closest ? element.closest(closest) : element);
        if (!root) return;
        const apply = () => root.querySelectorAll(selector).forEach((node) => node.setAttribute('aria-label', label));
        apply();
        const observer = new MutationObserver(apply);
        observer.observe(root, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [ref, selector, label, closest]);
};
