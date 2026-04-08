import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FeatureFlag {
    name: string;
    description: string;
    riskWeight: bigint;
    triggered: boolean;
}
export interface AnalysisResult {
    flags: Array<FeatureFlag>;
    prediction: string;
    confidence: bigint;
}
export interface backendInterface {
    analyzeUrl(url: string): Promise<AnalysisResult>;
}
