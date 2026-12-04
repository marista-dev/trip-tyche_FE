import { Button } from 'glisse';
import { Trash2 } from 'lucide-react';

import Header from '@/shared/components/common/Header';

interface ManageHeaderProps {
    title: string;
    subtitle?: string;
    selectedCount?: number;
    cancelLabel?: string;
    onBack: () => void;
    onCancel?: () => void;
    onDelete?: () => void;
}

const ManageHeader = ({
    title,
    subtitle,
    selectedCount = 0,
    cancelLabel = '취소',
    onBack,
    onCancel,
    onDelete,
}: ManageHeaderProps) => {
    const isSelecting = selectedCount > 0;

    return (
        <Header
            title={isSelecting ? `${selectedCount}장 선택` : title}
            subtitle={isSelecting ? undefined : subtitle}
            isBackButton
            onBack={onBack}
        >
            {isSelecting && (
                <>
                    {onDelete && (
                        <Button destructive icon={<Trash2 />} onClick={onDelete}>
                            삭제
                        </Button>
                    )}
                    {onCancel && <Button onClick={onCancel}>{cancelLabel}</Button>}
                </>
            )}
        </Header>
    );
};

export default ManageHeader;
