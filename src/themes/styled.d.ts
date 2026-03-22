import "styled-components";

declare module "styled-components" {
    export interface DefaultTheme {
        theme: string;
        colors: {
            background1: string,
            background2: string,
            text1: string,
            text2: string,
            border1: string
        };
    }
}