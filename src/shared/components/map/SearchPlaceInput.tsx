import { css } from '@emotion/react';

import BackButton from '@/shared/components/common/Button/BackButton';
import PlaceAutocomplete from '@/shared/components/map/PlaceAutocomplete';
import { COLORS } from '@/shared/constants/style';
import { useToastStore } from '@/shared/stores/useToastStore';
import { Location } from '@/shared/types/map';

interface SearchPlaceInputProps {
    isMapScriptLoaded: boolean;
    isBackButtonDisable: boolean;
    onLocationChange: (latitude: number, longitude: number) => void;
    onBack: () => void;
}

const SearchPlaceInput = ({
    isMapScriptLoaded,
    isBackButtonDisable,
    onLocationChange,
    onBack,
}: SearchPlaceInputProps) => {
    const { showToast } = useToastStore();

    const handlePlaceSelect = ({ latitude, longitude }: Location) => onLocationChange(latitude, longitude);

    if (!isMapScriptLoaded) return;

    return (
        <div css={container}>
            <BackButton css={backButtonStyle} onClick={onBack} disabled={isBackButtonDisable} />

            <PlaceAutocomplete
                placeholder='장소를 검색해주세요'
                css={autocompleteStyle}
                onPlaceSelect={handlePlaceSelect}
                onError={() => showToast('장소 검색에 실패했어요. 잠시 후 다시 시도해주세요')}
            />
        </div>
    );
};

const container = css`
    width: calc(100% - 32px);
    max-width: 428px;
    height: 54px;
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 1;
    display: flex;
    background-color: ${COLORS.BACKGROUND.WHITE};
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const backButtonStyle = css`
    --lg-control-size: 44px;
    align-self: center;
    margin: 0 2px 0 5px;
`;

const autocompleteStyle = css`
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;

    & > gmp-place-autocomplete {
        background-color: ${COLORS.BACKGROUND.WHITE};
        border: 0;
        border-radius: 0 10px 10px 0;
        color: ${COLORS.TEXT.BLACK};
        font-family: inherit;
        font-size: 15px;
    }
`;

export default SearchPlaceInput;
