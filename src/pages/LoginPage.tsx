import { useState, type SubmitEvent } from 'react'
import styled from '@emotion/styled'

export function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('[Login] 제출:', { username, password })
  }

  return (
    <Screen>
      <Form onSubmit={handleSubmit}>
        <Title>로그인</Title>

        <Field>
          아이디
          <Input
            name='username'
            autoComplete='username'
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder='아이디를 입력해주세요'
          />
        </Field>

        <Field>
          비밀번호
          <Input
            name='password'
            type='password'
            autoComplete='current-password'
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder='비밀번호를 입력해주세요'
          />
        </Field>

        <SubmitButton type='submit'>로그인</SubmitButton>
      </Form>
    </Screen>
  )
}

const Screen = styled.main`
  min-height: 100%;
  display: grid;
  place-items: center;
  padding: 24px;
`

const Form = styled.form`
  width: 100%;
  max-width: 400px;
  display: grid;
  gap: 16px;
  padding: 28px;
  border: 1px solid #e0e4e9;
  border-radius: 12px;
  background: white;
`

const Title = styled.h1`
  margin: 0 0 8px;
  font-size: 22px;
`

const Field = styled.label`
  display: grid;
  gap: 6px;
  font-size: 14px;
`

const Input = styled.input`
  height: 44px;
  padding: 0 12px;
  border: 1px solid #d5dae1;
  border-radius: 8px;
  font-size: 16px;
`

const SubmitButton = styled.button`
  height: 48px;
  margin-top: 8px;
  border: 0;
  border-radius: 8px;
  background: #242b34;
  color: white;
  cursor: pointer;
`
