declare module "fit-file-parser" {
    export default class FitParser {
        constructor(options?: {
            force?: boolean;
            speedUnit?: "mph" | "km/h";
            lengthUnit?: "m" | "km" | "mi";
            temperatureUnit?: "celsius" | "kelvin" | "fahrenheit";
            elapsedRecordField?: boolean;
            mode?: "cascade" | "list";
        });
        parse(
            buffer: ArrayBuffer,
            callback: (error: Error | null, data: unknown) => void
        ): void;
    }
}
