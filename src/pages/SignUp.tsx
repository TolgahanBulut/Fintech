import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/auth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { registerUser, loginUser } from '@/lib/api'

const schema = z.object({
  fullName: z.string().min(1, 'Ad soyad gerekli').min(2, 'En az 2 karakter girin'),
  email: z.string().min(1, 'E-posta gerekli').email('Geçerli bir e-posta girin'),
  password: z
    .string()
    .min(8, 'Şifre en az 8 karakter olmalı')
    .regex(/[A-Z]/, 'Şifre en az bir büyük harf içermeli')
    .regex(/[a-z]/, 'Şifre en az bir küçük harf içermeli')
    .regex(/[0-9]/, 'Şifre en az bir rakam içermeli')
    .regex(/[^A-Za-z0-9]/, 'Şifre en az bir özel karakter içermeli (!@#$%^&*)'),
})

type FormData = z.infer<typeof schema>

export function SignUp() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', password: '' },
  })

  const onSubmit = async (data: FormData) => {
    try {
      const registerResponse = await registerUser(data)
      
      if (registerResponse.success) {
        toast.success('Hesap oluşturuldu! Giriş yapılıyor...')
        
        const loginResponse = await loginUser({
          email: data.email,
          password: data.password,
        })
        
        if (loginResponse.success) {
          login(
            {
              id: loginResponse.data.user.id,
              fullName: loginResponse.data.user.fullName,
              email: loginResponse.data.user.email,
            },
            loginResponse.data.accessToken
          )
          
          navigate('/dashboard')
        }
      } else {
        toast.error(registerResponse.message || 'Kayıt yapılamadı.')
      }
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Kayıt yapılamadı. Lütfen tekrar deneyin.'
      toast.error(errorMessage)
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="text-[1.875rem] font-semibold leading-[100%] tracking-normal text-[#1B212D]">
        Create new account
      </h1>
      <p className="mt-2 text-base font-normal leading-[100%] tracking-normal text-[#78778B]">
        Welcome back! Please enter your details
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <Input
          label="Full Name"
          type="text"
          placeholder="Ad Soyad"
          error={errors.fullName?.message}
          disabled={isSubmitting}
          {...register('fullName')}
        />
        <Input
          label="Email"
          type="email"
          placeholder="example@gmail.com"
          error={errors.email?.message}
          disabled={isSubmitting}
          {...register('email')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          disabled={isSubmitting}
          {...register('password')}
        />
        <div className="flex flex-col gap-3 pt-3">
          <Button type="submit" className="w-full" loading={isSubmitting}>
            Create Account
          </Button>
          <Button type="button" variant="secondary" className="w-full" disabled={isSubmitting}>
            <GoogleIcon />
            Sign up with google
          </Button>
        </div>
      </form>
      <p className="mt-6 text-center text-sm font-normal leading-[100%] tracking-normal text-[#00000080]">
        Already have an account?{' '}
        <span className="relative inline-block">
          <Link 
            to="/sign-in" 
            className="text-sm font-medium leading-[100%] tracking-normal text-[#000000] hover:no-underline"
          >
            Sign in
          </Link>
          <img 
            src="/assets/images/sign-in-bottom-icon.png" 
            alt="" 
            className="absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2"
          />
        </span>
      </p>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}