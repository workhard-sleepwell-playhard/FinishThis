import { useState } from 'react';
import SignInForm from '../signIn/signIn.component';
import SignUpForm from '../signUpForm/signUpForm.component';
import { AuthContainer, ToggleButton, AuthWrapper } from './auth.styled.components';

const Login = () => {
    const [isSignUp, setIsSignUp] = useState(false);

    const toggleAuthMode = () => {
        setIsSignUp(!isSignUp);
    };

    return (
        <AuthWrapper>
            <AuthContainer>
                {isSignUp ? <SignUpForm /> : <SignInForm />}
                
                <ToggleButton onClick={toggleAuthMode}>
                    {isSignUp 
                        ? "Already have an account? Sign In" 
                        : "Don't have an account? Sign Up"
                    }
                </ToggleButton>
            </AuthContainer>
        </AuthWrapper>
    );
};

export default Login;
