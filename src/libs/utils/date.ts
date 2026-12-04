// Date를 ISO(YYYY-MM-DDTHH:mm:ss) 문자열로 변환
export const formatToISOLocal = (date: Date | null): string => {
    if (!date) return '';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

// --------------------------------
export const exceptTimeFromDateString = (dateString: string) => dateString.slice(0, 10);

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

const parseDate = (dateString?: string) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    return Number.isNaN(d.getTime()) ? null : d;
};

// YYYY-MM-DDTHH:mm:ss => MM월 DD일 (요일)
export const formatKoreanShortDate = (dateString: string) => {
    const d = parseDate(dateString);
    return d ? `${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})` : '';
};

// YYYY-MM-DDTHH:mm:ss => YYYY.MM.DD (요일)
export const formatDotDateWithWeekday = (dateString?: string) => {
    const d = parseDate(dateString);
    if (!d) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} (${WEEKDAYS[d.getDay()]})`;
};

// YYYY-MM-DDTHH:mm:ss => MM월 DD일
export const formatKoreanDate = (dateString: string, hasYear = false) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return hasYear ? `${year}년 ${month}월 ${day}일` : `${month}월 ${day}일`;
};

// YYYY-MM-DDTHH:mm:ss => 오전(후) HH:MM
export const formatKoreanTime = (dateString: string) => {
    const date = new Date(dateString);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');

    let period = '오전';

    if (hours === 0) {
        hours = 12;
    } else if (hours === 12) {
        period = '오후';
    } else if (hours > 12) {
        hours -= 12;
        period = '오후';
    }

    return `${period} ${hours}:${minutes}`;
};
