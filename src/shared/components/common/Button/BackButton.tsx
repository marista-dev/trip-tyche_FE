import { Button } from 'glisse';
import { ChevronLeft } from 'lucide-react';

interface BackButtonProps {
    onClick: () => void;
    disabled?: boolean;
    className?: string;
}

/** 둥근 유리 뒤로 가기. 크기는 놓인 곳의 --lg-control-size를 따른다(머리 44px, 지도·사진 위 52px). */
const BackButton = ({ onClick, disabled, className }: BackButtonProps) => (
    <Button
        className={className}
        icon={<ChevronLeft strokeWidth={2.8} />}
        aria-label='뒤로 가기'
        disabled={disabled}
        onClick={onClick}
    />
);

export default BackButton;
