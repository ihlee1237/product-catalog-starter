import { useEffect, useState } from "react";

/**
 * 값의 변경을 delay(ms)만큼 지연시켜 반환하는 훅.
 *
 * @example
 *   const debouncedQuery = useDebounce(query, 300)
 *   useEffect(() => { fetchSearch(debouncedQuery) }, [debouncedQuery])
 *
 * ─────────────────────────────────────────────────────────
 * ✏️ [작성할 부분] useEffect 안을 채우세요.
 *
 * 힌트:
 *   1) setTimeout으로 setDebouncedValue(value) 예약
 *   2) cleanup에서 clearTimeout으로 이전 타이머 취소
 *   3) value 또는 delay가 바뀌면 자연스럽게 재시작됨
 * ─────────────────────────────────────────────────────────
 */
export function useDebounce<T>(value: T, delay: number): T {
	const [debouncedValue, setDebouncedValue] = useState<T>(value);

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);
		return () => {
			clearTimeout(timeoutId);
		};
	}, [value, delay]);

	return debouncedValue;
}
