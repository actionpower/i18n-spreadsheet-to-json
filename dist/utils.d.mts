import { I18nConfig } from "./types.mjs";
/**
 * i18nconfig.json 누락/오류 시 라이브러리가 던지는 에러.
 * CLI는 이 에러를 잡아서 안내 메시지를 보여주고 종료한다.
 */
export declare class I18nConfigError extends Error {
    constructor(message?: string);
}
/**
 * 테스트 환경인지 확인
 */
export declare const isTestEnvironment: () => boolean;
/**
 * 테스트 설정 반환
 */
export declare const getTestConfig: () => I18nConfig;
/**
 * 설정 에러 처리
 */
export declare const handleConfigError: () => void;
/**
 * 1-indexed 컬럼 번호를 Google Sheets A1 표기 알파벳으로 변환.
 * 1→A, 26→Z, 27→AA, 28→AB, 702→ZZ, 703→AAA.
 * Sheets 표기는 0이 없는 bijective base-26이라 매 자리에서 -1 한다.
 */
export declare const numberToAlphabet: (number: number) => string;
/**
 * API 에러 생성 헬퍼 함수
 */
export declare const createApiError: (prefix: string, error: unknown) => Error;
