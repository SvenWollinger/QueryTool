import styled, {useTheme} from "styled-components";

const MainContainer = styled.div`
    background-color: ${({theme}) => theme.colors.background1 };
    color: ${({theme}) => theme.colors.text1 };
    display: flex;
    flex-direction: column;
    align-content: center;
    align-items: center;
`;

const MainTitle = styled.h1`
    font-size: 40px;
`;

export default function App() {
    document.body.style.backgroundColor = useTheme().colors.background1;

    return (
        <MainContainer>
            <MainTitle>QueryTool</MainTitle>

        </MainContainer>
    )
}