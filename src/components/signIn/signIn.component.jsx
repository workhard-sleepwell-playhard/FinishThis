import {  useState } from "react";
import {SignInContainer, Title, ButtonContainer } from './signIn.styled.component';
import { signInAuthUserWithEmailAndPassword, signInWithGooglePopup, createUserDocumentFromAuth } from '../../utils/firebase/firebase.utils'
import FormInputs from "../formInput/formInput.component";
import Button, {BUTTON_TYPES_CLASSES }  from "../button/button.component";


const defaultFormFields = {
    email: '',
    password: '',
};

const SignInForm = () => {

    const[formFields, setFormFields] = useState(defaultFormFields);
    
    const {email, password} = formFields;

    const resetFormFields = () => {
        setFormFields(defaultFormFields);
    };

    const signInWithGoogle = async () => {
        const {user} = await signInWithGooglePopup();
         const userDocRef = await createUserDocumentFromAuth(user)
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

    try {  await signInAuthUserWithEmailAndPassword (email, password);
        }catch(error) {
        switch(error.code){
            case'auth/wrong-password':
                alert('incorrect password for email');
                break;
            case 'auth/user-not-found':
                alert('no user associated with this email');
                break;
            case 'auth/invalid-credential':
                alert('invaild user credential');
                break;
            default:
                console.log(error);

        }
    }
    }
    const handleChange = (event) => {
    const {name, value} = event.target;

    setFormFields({...formFields,[name]:value});
    }


  return (
        <SignInContainer>
            <Title>Todo Now</Title>
            <form onSubmit = {handleSubmit}>
              <FormInputs
               required onChange={handleChange} 
               label='email'
               type='email' 
               name='email' 
               value={email}
                />

              <FormInputs 
              required onChange={handleChange} 
              label='password'
              type='password' 
              name='password' 
              value={password}
              />
            <ButtonContainer>
            <Button type='submit'>Sign In</Button>
            <Button buttonType={BUTTON_TYPES_CLASSES.google} type='button' onClick={signInWithGoogle}>Google sign in</Button>
            </ButtonContainer>
            </form>
        </SignInContainer>
  )
}

export default SignInForm
