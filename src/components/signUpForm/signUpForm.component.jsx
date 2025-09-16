import {useState} from 'react';
import FormInputs from '../formInput/formInput.component'
import Button from '../button/button.component'
import {createAuthUserWithEmailAndPassword, createUserDocumentFromAuth} from '../../utils/firebase/firebase.utils'



import { SignUpContainer, Title, ButtonContainer} from './signUpForm.styled.components';


const defaultFormFields = {
    userName: '',
    email: '',
    password: '',
    confirmPassword:'',
};


const SignUpForm = () => {
const[formFields, setFormFields] = useState(defaultFormFields);
const  {userName,email,password, confirmPassword} = formFields;

const resetFormFields = () => {
        setFormFields(defaultFormFields);
    };
 const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
        alert('password do not match');
        return;
    }

    try{
        const {user} = await createAuthUserWithEmailAndPassword(
            email,
            password
        );
        console.log( 'account create', user)

        await createUserDocumentFromAuth(user, {userName});

        resetFormFields();
        
    }catch (error){
        if (error.code === 'auth/email-already-in-use'){
            alert('Cannot create user, email already in use');
            }
            else if (error.code === 'auth/weak-password'){
             alert('Password should be at least 6 characters')   
            }
            else {
                console.log('user creation encountered and error', error);
            }
    }
 } 

    const handleChange = (event) => {
    const {name, value} = event.target;

    setFormFields({...formFields,[name]:value});
    }


return (
     <SignUpContainer>
            <Title>Todo Now</Title>
            <span>Create a new account here</span>
            <form onSubmit={handleSubmit}>
              <FormInputs
               required 
               onChange={handleChange} 
               label='userName'
               type='text' 
               name='userName' 
               value={userName}
                />

              <FormInputs 
              required 
              onChange={handleChange} 
              label='email'
              type='email' 
              name='email' 
              value={email}
              />
              <FormInputs
               required 
               onChange={handleChange} 
               label='password'
               type='password' 
               name='password' 
               value={password}
                />

              <FormInputs 
              required 
              onChange={handleChange} 
              label='confirmPassword'
              type='password' 
              name='confirmPassword' 
              value={confirmPassword}
              />
              <ButtonContainer>
                <Button type='submit'>Sign Up</Button>
             </ButtonContainer>
            </form>
        </SignUpContainer>
)
}

export default SignUpForm; 