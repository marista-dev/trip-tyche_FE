import { useState } from 'react';

import { useMediaDelete } from '@/domains/media/hooks/mutations';
import { MediaFile } from '@/domains/media/types';
import { useToastStore } from '@/shared/stores/useToastStore';

/**
 * 고른 사진 삭제: 확인 창 → 삭제 → 결과 토스트.
 * 확인 창은 요청 전에 닫는다 — 열린 <dialog>는 top layer라 '삭제 중' 표시를 덮고, 그동안 다시 누를 수 있다.
 */
export const useDeleteSelectedMedia = (tripKey: string, onDeleted: () => void) => {
    const { showToast } = useToastStore();
    const { mutate, isPending } = useMediaDelete();
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const deleteSelected = (images: MediaFile[]) => {
        setIsConfirmOpen(false);
        if (images.length === 0) return;
        mutate(
            { tripKey, images },
            {
                onSuccess: (result) => {
                    showToast(result.success ? result.data : result.error);
                    onDeleted();
                },
                onError: () => showToast('사진을 삭제하지 못했어요'),
            },
        );
    };

    return {
        isDeleting: isPending,
        isConfirmOpen,
        openConfirm: () => setIsConfirmOpen(true),
        closeConfirm: () => setIsConfirmOpen(false),
        deleteSelected,
    };
};
