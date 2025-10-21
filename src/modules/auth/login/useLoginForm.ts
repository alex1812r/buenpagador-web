import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from './login.schema';

export function useLoginForm() {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = form;

  const quickLogin = (email: string, password: string) => {
    setValue("email", email);
    setValue("password", password);
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    quickLogin
  };
}
