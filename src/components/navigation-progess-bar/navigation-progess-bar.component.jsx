import {
  NavigationProgressBarContainer,
  TitleContainer,
  ProgressBar,
  ProgressCompleted
} from './navigation-progess-bar.styled.componet';

const NavigationProgressBar = () => {
    return(
        <NavigationProgressBarContainer>
            <TitleContainer>
                <span>Tasks Progress</span> 
                <span>%</span>
            </TitleContainer>
            <ProgressBar></ProgressBar>
            <ProgressCompleted> 0 out of 0 </ProgressCompleted>
        </NavigationProgressBarContainer>
    )
}

export default NavigationProgressBar;