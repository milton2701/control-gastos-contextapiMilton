type ErrorMessageProps = {
    children: React.ReactNode
}

export default function ErrorMessage({ children } : ErrorMessageProps) {
  return (
    <p className="bg-red-500 text-white p-2 rounded-lg text-center font-bold">
      {children}
    </p>
  )
}

