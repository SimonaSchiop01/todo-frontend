import { SEVERITY } from "../constants/severity.constants";

export type Severity=(typeof SEVERITY)[keyof typeof SEVERITY];